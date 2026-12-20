const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/User");
const Order = require("../models/Order");
const Expense = require("../models/Expense");
const OfficerAudit = require("../models/OfficerAudit");
const CustomerMembership = require("../models/CustomerMembership");
const {
  customerKeyFromPhone,
  ensureCustomerMembership,
  normalizeCustomerName,
} = require("../utils/customerMembership");
const {
  recordCompletedOrder,
  serializeMembership,
} = require("../utils/customerCertificates");
const { cloudinary } = require("../config/cloudinary");
const requireAuth = require("../middleware/requireAuth");
const requireAdmin = require("../middleware/requireAdmin");

router.use(requireAuth, requireAdmin);

function receivedAmount(order) {
  const total = Math.max(Number(order.totalPrice) || 0, 0);
  const historyTotal = (order.paymentHistory || []).reduce(
    (sum, payment) => sum + Number(payment.amount || 0),
    0,
  );
  const recorded = Math.max(
    Number(order.amountReceived || 0),
    Number(order.advancePayment || 0),
    historyTotal,
  );
  const inferred = order.remainingBalance == null
    ? 0
    : Math.max(total - Number(order.remainingBalance || 0), 0);
  return Math.min(total, recorded || inferred);
}

function orderPhotoPublicId(url) {
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname !== "res.cloudinary.com") return "";
    const segments = parsedUrl.pathname.split("/").filter(Boolean);
    const uploadIndex = segments.indexOf("upload");
    if (uploadIndex < 0) return "";
    const assetSegments = segments.slice(uploadIndex + 1);
    const versionIndex = assetSegments.findIndex((segment) => /^v\d+$/.test(segment));
    if (versionIndex < 0) return "";
    const publicId = assetSegments.slice(versionIndex + 1).join("/");
    return publicId.replace(/\.[^/.]+$/, "");
  } catch {
    return "";
  }
}

async function removeOrderPhotos(orders) {
  const publicIds = new Set();
  for (const order of orders) {
    (order.beforePhotoPublicIds || []).forEach((id) => publicIds.add(id));
    (order.completionPhotoPublicIds || []).forEach((id) => publicIds.add(id));
    for (const url of [...(order.beforePhotos || []), ...(order.completionPhotos || [])]) {
      if (!String(url).includes("res.cloudinary.com")) continue;
      const publicId = orderPhotoPublicId(url);
      if (!publicId) {
        throw new Error("Unable to identify a stored order photo for deletion");
      }
      publicIds.add(publicId);
    }
  }

  const results = await Promise.all(
    Array.from(publicIds, (publicId) => cloudinary.uploader.destroy(publicId)),
  );
  if (results.some((result) => !["ok", "not found"].includes(result.result))) {
    throw new Error("Cloudinary did not confirm deletion of every order photo");
  }
}

async function removeOrderInterviews(orders) {
  const publicIds = new Set();
  for (const order of orders) {
    if (order.customerInterviewPublicId) {
      publicIds.add(order.customerInterviewPublicId);
    } else if (order.customerInterviewUrl) {
      const publicId = orderPhotoPublicId(order.customerInterviewUrl);
      if (!publicId) throw new Error("Unable to identify a stored customer interview for deletion");
      publicIds.add(publicId);
    }
  }
  const results = await Promise.all(
    Array.from(publicIds, (publicId) => cloudinary.uploader.destroy(publicId, { resource_type: "video" })),
  );
  if (results.some((result) => !["ok", "not found"].includes(result.result))) {
    throw new Error("Cloudinary did not confirm deletion of every customer interview");
  }
}

function auditDateBoundary(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const dateStart = new Date(`${value}T00:00:00+03:00`);
  if (
    Number.isNaN(dateStart.getTime()) ||
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Addis_Ababa",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(dateStart) !== value
  ) return null;
  const date = new Date(`${value}T23:59:59.999+03:00`);
  if (Number.isNaN(date.getTime())) return null;
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Addis_Ababa",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return value === today ? new Date() : date;
}

function dateFallsInAuditPeriod(value, periodStart, closedAt) {
  const date = new Date(value);
  return !Number.isNaN(date.getTime())
    && (!periodStart || date > periodStart)
    && date <= closedAt;
}

function auditPeriodDateQuery(periodStart, closedAt) {
  return {
    ...(periodStart ? { $gt: periodStart } : {}),
    $lte: closedAt,
  };
}

async function calculateAuditSnapshot(officerId, periodStart, closedAt, openingBalance) {
  const orders = await Order.find({
    receivedBy: officerId,
    createdAt: { $lte: closedAt },
  }).select("_id createdAt status totalPrice paymentHistory remainingBalance");
  const periodOrders = orders.filter((order) =>
    dateFallsInAuditPeriod(order.createdAt, periodStart, closedAt),
  );
  const expenses = await Expense.find({
    recordedBy: officerId,
    createdAt: auditPeriodDateQuery(periodStart, closedAt),
  }).select("amount");
  let collectedTotal = 0;
  for (const order of orders) {
    const payments = Array.isArray(order.paymentHistory) ? order.paymentHistory : [];
    if (payments.length) {
      collectedTotal += payments.reduce((sum, payment) => {
        const paidAt = payment.receivedAt || order.createdAt;
        return dateFallsInAuditPeriod(paidAt, periodStart, closedAt)
          ? sum + Number(payment.amount || 0)
          : sum;
      }, 0);
    } else if (dateFallsInAuditPeriod(order.createdAt, periodStart, closedAt)) {
      collectedTotal += receivedAmount(order);
    }
  }

  const expenseTotal = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const closingBalance = orders.reduce(
    (sum, order) => sum + Math.max(Number(order.remainingBalance || 0), 0),
    0,
  );

  return {
    orderCount: periodOrders.length,
    completedCount: periodOrders.filter((order) => order.status === "completed").length,
    agreedTotal: periodOrders.reduce((sum, order) => sum + Number(order.totalPrice || 0), 0),
    collectedTotal,
    expenseCount: expenses.length,
    expenseTotal,
    openingBalance,
    closingBalance,
    netTotal: collectedTotal - expenseTotal,
  };
}

async function recalculateOfficerAudits(officerId) {
  const audits = await OfficerAudit.find({ officerId }).sort({ closedAt: 1, _id: 1 });
  let previousAudit = null;
  const updates = [];

  for (const audit of audits) {
    const periodStart = previousAudit ? previousAudit.closedAt : null;
    const snapshot = await calculateAuditSnapshot(
      officerId,
      periodStart,
      audit.closedAt,
      previousAudit ? previousAudit.closingBalance : 0,
    );
    updates.push({
      updateOne: {
        filter: { _id: audit._id },
        update: { $set: { periodStart, ...snapshot } },
      },
    });
    previousAudit = { closedAt: audit.closedAt, closingBalance: snapshot.closingBalance };
  }

  if (updates.length) await OfficerAudit.bulkWrite(updates);
}

router.get("/officers", async (req, res) => {
  try {
    const officers = await User.find({ role: "officer" })
      .select("_id name phone role")
      .sort({ name: 1, phone: 1 });

    return res.json({ success: true, officers });
  } catch (error) {
    console.error("Load officers failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load officer accounts",
    });
  }
});

router.get("/customers", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    const memberships = await CustomerMembership.find().sort({ createdAt: -1 });
    const membershipsById = new Map(
      memberships.map((membership) => [membership.memberId, membership]),
    );
    const customers = new Map();
    const orderMemberIds = new Map();

    function serviceHistoryFor(membership) {
      return (membership.serviceHistory || []).map((service) => ({
        orderId: String(service.orderId),
        vehicleModel: service.vehicleModel || "",
        vehiclePlate: service.vehiclePlate || "",
        services: Array.isArray(service.services) ? service.services : [],
        completedAt: service.completedAt,
        officerName: service.officerName || "",
      }));
    }

    function addMembership(membership) {
      membershipsById.set(membership.memberId, membership);
      if (customers.has(membership.memberId)) return customers.get(membership.memberId);
      const serviceHistory = serviceHistoryFor(membership);
      const latestService = serviceHistory.reduce((latest, service) =>
        !latest || new Date(service.completedAt) > new Date(latest.completedAt)
          ? service
          : latest, null);
      const customer = {
        customerKey: membership.memberId,
        name: membership.name || "",
        phone: membership.phone || "",
        memberId: membership.memberId,
        serviceHistory,
        orders: [],
        agreedTotal: 0,
        collectedTotal: 0,
        outstandingTotal: 0,
        lastOrderAt: latestService?.completedAt || membership.firstServiceAt || membership.createdAt,
      };
      customers.set(membership.memberId, customer);
      return customer;
    }

    memberships.forEach(addMembership);

    for (const order of orders) {
      let membership = membershipsById.get(order.customerMemberId);
      if (!membership || normalizeCustomerName(membership.name) !== normalizeCustomerName(order.customerName)) {
        membership = await ensureCustomerMembership({
          name: order.customerName,
          phone: order.customerPhone,
        });
      }

      if (!membership.name && order.customerName) {
        membership.name = order.customerName;
        await membership.save();
      }
      if (!membership.phone && order.customerPhone) {
        membership.phone = order.customerPhone;
        await membership.save();
      }
      if (order.customerMemberId !== membership.memberId) {
        order.customerMemberId = membership.memberId;
        await order.save();
      }

      const historyContainsOrder = (membership.serviceHistory || []).some(
        (service) => String(service.orderId) === String(order._id),
      );
      if (order.status === "completed" && order.completedAt && !historyContainsOrder) {
        const result = await recordCompletedOrder(order);
        membership = result.membership;
        if (order.customerMemberId !== membership.memberId) {
          order.customerMemberId = membership.memberId;
          await order.save();
        }
      }

      orderMemberIds.set(String(order._id), membership.memberId);
      const customer = addMembership(membership);
      customer.name = membership.name || customer.name || order.customerName || "";
      customer.phone = membership.phone || customer.phone || order.customerPhone || "";
      customer.orders.push(order);
      customer.agreedTotal += Number(order.totalPrice || 0);
      customer.collectedTotal += receivedAmount(order);
      customer.outstandingTotal += Math.max(
        Number(order.totalPrice || 0) - receivedAmount(order),
        0,
      );
      if (!customer.lastOrderAt || new Date(order.createdAt) > new Date(customer.lastOrderAt)) {
        customer.lastOrderAt = order.createdAt;
      }
    }

    for (const [memberId, membership] of membershipsById) {
      const misplacedOrders = (membership.serviceHistory || []).filter((service) => {
        const assignedMemberId = orderMemberIds.get(String(service.orderId));
        return assignedMemberId && assignedMemberId !== memberId;
      });
      if (misplacedOrders.length) {
        membership.serviceHistory = membership.serviceHistory.filter(
          (service) => !misplacedOrders.some(
            (misplaced) => String(misplaced.orderId) === String(service.orderId),
          ),
        );
        await membership.save();
      }
      const customer = customers.get(memberId);
      if (customer) customer.serviceHistory = serviceHistoryFor(membership);
    }

    return res.json({
      success: true,
      customers: Array.from(customers.values()).map((customer) => ({
        ...customer,
        archivedServices: customer.serviceHistory.filter(
          (service) => !customer.orders.some((order) => String(order._id) === service.orderId),
        ),
        orderCount: new Set([
          ...customer.orders.map((order) => String(order._id)),
          ...customer.serviceHistory.map((service) => service.orderId),
        ]).size,
      })),
    });
  } catch (error) {
    console.error("Load customer records failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load customer records",
    });
  }
});

router.get("/customers/:customerKey/certificate", async (req, res) => {
  try {
    const memberId = req.params.customerKey;
    if (!/^TEME-CUS-\d{4,}$/.test(memberId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer record",
      });
    }

    let membership = await CustomerMembership.findOne({ memberId });
    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Customer membership was not found",
      });
    }
    const completedOrders = await Order.find({
      status: "completed",
      customerMemberId: memberId,
      completedAt: { $exists: true, $ne: null },
    })
      .select("_id customerName customerPhone vehiclePlate vehicleModel services status completedAt receivedBy receivedByName")
      .sort({ completedAt: 1, _id: 1 })
      .lean();
    for (const order of completedOrders) {
      if (normalizeCustomerName(order.customerName) !== normalizeCustomerName(membership.name)) {
        const correctMembership = await ensureCustomerMembership({
          name: order.customerName,
          phone: order.customerPhone,
        });
        await Order.updateOne(
          { _id: order._id },
          { $set: { customerMemberId: correctMembership.memberId } },
        );
        continue;
      }
      const result = await recordCompletedOrder(order);
      membership = result.membership;
    }

    return res.json({
      success: true,
      membership: serializeMembership(membership),
    });
  } catch (error) {
    console.error("Load admin customer certificate failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load the customer certificate",
    });
  }
});

router.delete("/customers/:customerKey", async (req, res) => {
  try {
    const memberId = req.params.customerKey;
    if (!/^TEME-CUS-\d{4,}$/.test(memberId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer record",
      });
    }

    const membership = await CustomerMembership.findOne({ memberId });
    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Customer record not found",
      });
    }
    const allOrders = await Order.find().select(
      "_id customerMemberId customerName customerPhone beforePhotos completionPhotos beforePhotoPublicIds completionPhotoPublicIds customerInterviewUrl customerInterviewPublicId",
    );
    const phoneKey = customerKeyFromPhone(membership.phone);
    const normalizedName = normalizeCustomerName(membership.name);
    const customerOrders = allOrders.filter((order) =>
      order.customerMemberId === memberId
      || (
        !order.customerMemberId
        && customerKeyFromPhone(order.customerPhone) === phoneKey
        && normalizeCustomerName(order.customerName) === normalizedName
      ),
    );

    if (customerOrders.length) {
      await removeOrderPhotos(customerOrders);
      await removeOrderInterviews(customerOrders);
    }
    const deletion = customerOrders.length
      ? await Order.deleteMany({
          _id: { $in: customerOrders.map((order) => order._id) },
        })
      : { deletedCount: 0 };
    await CustomerMembership.deleteOne({ memberId });
    return res.json({
      success: true,
      deletedOrders: deletion.deletedCount || 0,
      message: "Customer and all linked order history were removed",
    });
  } catch (error) {
    console.error("Delete customer record failed:", error);
    return res.status(502).json({
      success: false,
      message: error.message || "Unable to delete the customer record",
    });
  }
});

router.get("/audits", async (req, res) => {
  try {
    const audits = await OfficerAudit.find().sort({ closedAt: -1, createdAt: -1 });
    return res.json({ success: true, audits });
  } catch (error) {
    console.error("Load officer audits failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load officer audit records",
    });
  }
});

router.delete("/audits/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid audit record",
      });
    }

    const audit = await OfficerAudit.findById(req.params.id);
    if (!audit) {
      return res.status(404).json({
        success: false,
        message: "Audit record not found",
      });
    }

    const orderCandidates = await Order.find({
      receivedBy: audit.officerId,
      createdAt: { $lte: audit.closedAt },
    });
    const ordersToDelete = orderCandidates.filter((order) => {
      if (dateFallsInAuditPeriod(order.createdAt, audit.periodStart, audit.closedAt)) {
        return true;
      }
      return (order.paymentHistory || []).some((payment) =>
        dateFallsInAuditPeriod(
          payment.receivedAt || order.createdAt,
          audit.periodStart,
          audit.closedAt,
        ),
      );
    });
    const expenseFilter = {
      recordedBy: audit.officerId,
      createdAt: auditPeriodDateQuery(audit.periodStart, audit.closedAt),
    };
    const expensesToDelete = await Expense.find(expenseFilter).select("_id");
    const orderIds = ordersToDelete.map((order) => order._id);
    const membershipsWithHistory = orderIds.length
      ? await CustomerMembership.find({ "serviceHistory.orderId": { $in: orderIds } })
      : [];

    await removeOrderPhotos(ordersToDelete);
    await removeOrderInterviews(ordersToDelete);

    if (orderIds.length) {
      await Order.deleteMany({ _id: { $in: orderIds } });
    }
    if (expensesToDelete.length) {
      await Expense.deleteMany({ _id: { $in: expensesToDelete.map((expense) => expense._id) } });
    }

    if (membershipsWithHistory.length) {
      await CustomerMembership.updateMany(
        { "serviceHistory.orderId": { $in: orderIds } },
        { $pull: { serviceHistory: { orderId: { $in: orderIds } } } },
      );
      for (const affectedMembership of membershipsWithHistory) {
        const membership = await CustomerMembership.findById(affectedMembership._id);
        if (!membership) continue;
        const firstRemainingService = membership.serviceHistory
          .slice()
          .sort((left, right) => new Date(left.completedAt) - new Date(right.completedAt))[0];
        if (firstRemainingService) {
          membership.firstServiceAt = firstRemainingService.completedAt;
          membership.certificateIssuedAt = firstRemainingService.completedAt;
        } else {
          membership.firstServiceAt = undefined;
          membership.certificateIssuedAt = undefined;
        }
        await membership.save();
      }
    }

    await audit.deleteOne();
    await recalculateOfficerAudits(audit.officerId);

    return res.json({
      success: true,
      deletedOrders: orderIds.length,
      deletedExpenses: expensesToDelete.length,
      message: "Audit and related order and expense records were deleted",
    });
  } catch (error) {
    console.error("Delete officer audit failed:", error);
    return res.status(502).json({
      success: false,
      message: error.message || "Unable to delete the audit and its related records",
    });
  }
});

router.post("/officers/:id/audits", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid officer account",
      });
    }

    const officer = await User.findOne({
      _id: req.params.id,
      role: "officer",
    }).select("_id name phone");
    if (!officer) {
      return res.status(404).json({
        success: false,
        message: "Officer account not found",
      });
    }

    const closedAt = auditDateBoundary(req.body.closedAt);
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Addis_Ababa",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    if (!closedAt || req.body.closedAt > today) {
      return res.status(400).json({
        success: false,
        message: "Choose a valid audit date that is not in the future",
      });
    }

    const previousAudit = await OfficerAudit.findOne({ officerId: officer._id })
      .sort({ closedAt: -1 });
    if (previousAudit && closedAt <= previousAudit.closedAt) {
      return res.status(409).json({
        success: false,
        message: "The audit date must be after the previous closed period",
      });
    }

    const periodStart = previousAudit ? previousAudit.closedAt : null;
    const snapshot = await calculateAuditSnapshot(
      officer._id,
      periodStart,
      closedAt,
      previousAudit ? previousAudit.closingBalance : 0,
    );

    const audit = await OfficerAudit.create({
      officerId: officer._id,
      officerName: officer.name || officer.phone || "Former officer",
      officerPhone: officer.phone || "",
      periodStart,
      closedAt,
      ...snapshot,
      closedBy: req.user._id,
      closedByName: req.user.name || req.user.phone || "",
    });

    return res.status(201).json({ success: true, audit });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An audit is already closed for this officer on that date",
      });
    }
    console.error("Close officer audit failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to close the officer audit",
    });
  }
});

router.delete("/officers/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid officer account",
      });
    }

    const officer = await User.findOne({
      _id: req.params.id,
      role: "officer",
    }).select("_id name phone");
    const officerOrders = await Order.find({ receivedBy: req.params.id }).select(
      "_id beforePhotos completionPhotos beforePhotoPublicIds completionPhotoPublicIds customerInterviewUrl customerInterviewPublicId",
    );
    const officerExpenses = await Expense.find({ recordedBy: req.params.id }).select("_id");
    if (!officer && !officerOrders.length && !officerExpenses.length) {
      return res.status(404).json({
        success: false,
        message: "Officer account not found",
      });
    }

    await removeOrderPhotos(officerOrders);
    await removeOrderInterviews(officerOrders);
    await Order.deleteMany({ receivedBy: req.params.id });
    await Expense.deleteMany({ recordedBy: req.params.id });
    if (officer) await User.deleteOne({ _id: officer._id, role: "officer" });
    return res.json({
      success: true,
      message: "Officer account, orders, expenses, and order photos were deleted",
      deletedOrders: officerOrders.length,
      deletedExpenses: officerExpenses.length,
    });
  } catch (error) {
    console.error("Remove officer account failed:", error);
    return res.status(502).json({
      success: false,
      message: error.message || "Unable to remove the officer account and its records",
    });
  }
});

module.exports = router;
