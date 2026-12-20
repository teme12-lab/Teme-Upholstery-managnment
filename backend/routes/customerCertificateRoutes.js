const express = require("express");
const Order = require("../models/Order");
const CustomerMembership = require("../models/CustomerMembership");
const requireAuth = require("../middleware/requireAuth");
const {
  customerKeyFromPhone,
  ensureCustomerMembership,
  normalizeCustomerName,
} = require("../utils/customerMembership");
const {
  recordCompletedOrder,
  serializeMembership,
} = require("../utils/customerCertificates");

const router = express.Router();
const COMPLETED_ORDER_FIELDS = [
  "_id",
  "customerName",
  "customerPhone",
  "vehiclePlate",
  "vehicleModel",
  "services",
  "status",
  "completedAt",
  "customerMemberId",
  "receivedBy",
  "receivedByName",
].join(" ");

router.use(requireAuth);

router.get("/lookup", async (req, res) => {
  try {
    const customers = await CustomerMembership.find()
      .select("memberId name phone")
      .sort({ name: 1, memberId: 1 })
      .lean();
    return res.json({
      success: true,
      customers: customers.map(({ memberId, name, phone }) => ({
        memberId,
        name: name || "",
        phone: phone || "",
      })),
    });
  } catch (error) {
    console.error("Load customer profiles failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load customer profiles",
    });
  }
});

async function loadCompletedOrders() {
  return Order.find({ status: "completed" })
    .select(COMPLETED_ORDER_FIELDS)
    .sort({ completedAt: 1, _id: 1 })
    .lean();
}

async function populateMembershipHistory(membership, completedOrders) {
  const relatedOrders = completedOrders.filter(
    (order) => (
      String(order.customerMemberId || "") === membership.memberId
      && normalizeCustomerName(order.customerName) === normalizeCustomerName(membership.name)
    )
      || (
        !order.customerMemberId
        && customerKeyFromPhone(order.customerPhone) === membership.customerKey
        && normalizeCustomerName(order.customerName) === normalizeCustomerName(membership.name)
      ),
  );
  let currentMembership = membership;
  let certificateGenerated = false;

  for (const order of relatedOrders) {
    const result = await recordCompletedOrder(order);
    currentMembership = result.membership;
    certificateGenerated = certificateGenerated || result.certificateGenerated;
    if (order.customerMemberId !== currentMembership.memberId) {
      await Order.updateOne(
        { _id: order._id },
        { $set: { customerMemberId: currentMembership.memberId } },
      );
      order.customerMemberId = currentMembership.memberId;
    }
  }

  return { membership: currentMembership, certificateGenerated };
}

router.get("/", async (req, res) => {
  try {
    const completedOrders = await loadCompletedOrders();
    const visibleOrders = req.user.role === "admin"
      ? completedOrders
      : completedOrders.filter((order) => String(order.receivedBy) === String(req.user._id));
    const customersByMemberId = new Map();
    for (const order of visibleOrders) {
      let membership = order.customerMemberId
        ? await CustomerMembership.findOne({ memberId: order.customerMemberId })
        : null;
      if (!membership || normalizeCustomerName(membership.name) !== normalizeCustomerName(order.customerName)) {
        membership = await ensureCustomerMembership({
          name: order.customerName,
          phone: order.customerPhone,
        });
      }
      if (order.customerMemberId !== membership.memberId) {
        await Order.updateOne(
          { _id: order._id },
          { $set: { customerMemberId: membership.memberId } },
        );
        order.customerMemberId = membership.memberId;
      }
      customersByMemberId.set(membership.memberId, membership);
    }

    const memberships = [];
    for (const membership of customersByMemberId.values()) {
      const result = await populateMembershipHistory(membership, completedOrders);
      memberships.push(serializeMembership(result.membership));
    }

    memberships.sort(
      (left, right) => new Date(right.firstServiceAt) - new Date(left.firstServiceAt),
    );
    return res.json({
      success: true,
      memberships,
      totalCustomers: memberships.length,
      issuedCertificates: memberships.filter((item) => item.certificateIssuedAt).length,
      newCustomers: memberships.filter((item) => item.serviceHistory.length === 1).length,
      returningCustomers: memberships.filter((item) => item.serviceHistory.length > 1).length,
    });
  } catch (error) {
    console.error("Load customer certificates failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load customer certificates",
    });
  }
});

router.get("/order/:orderId", async (req, res) => {
  try {
    const filter = { _id: req.params.orderId, status: "completed" };
    if (req.user.role !== "admin") filter.receivedBy = req.user._id;

    const order = await Order.findOne(filter);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Completed order not found",
      });
    }

    const completedOrders = await loadCompletedOrders();
    let membership = order.customerMemberId
      ? await CustomerMembership.findOne({ memberId: order.customerMemberId })
      : null;
    if (!membership || normalizeCustomerName(membership.name) !== normalizeCustomerName(order.customerName)) {
      membership = await ensureCustomerMembership({
        name: order.customerName,
        phone: order.customerPhone,
      });
    }
    if (order.customerMemberId !== membership.memberId) {
      order.customerMemberId = membership.memberId;
      await order.save();
    }
    const completedOrder = completedOrders.find(
      (item) => String(item._id) === String(order._id),
    );
    if (completedOrder) completedOrder.customerMemberId = membership.memberId;
    const result = await populateMembershipHistory(membership, completedOrders);
    if (order.customerMemberId !== result.membership.memberId) {
      order.customerMemberId = result.membership.memberId;
      await order.save();
    }

    return res.json({
      success: true,
      membership: serializeMembership(result.membership),
      certificateGenerated: result.certificateGenerated,
    });
  } catch (error) {
    console.error("Load completed-order certificate failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load the customer certificate",
    });
  }
});

router.get("/history/:qrToken", async (req, res) => {
  try {
    if (!/^[a-f0-9]{64}$/.test(req.params.qrToken)) {
      return res.status(404).json({
        success: false,
        message: "Customer history not found",
      });
    }

    let membership = await CustomerMembership.findOne({ qrToken: req.params.qrToken });
    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Customer history not found",
      });
    }

    const completedOrders = await loadCompletedOrders();
    const result = await populateMembershipHistory(membership, completedOrders);
    membership = result.membership;
    const officerHasServedCustomer = (membership.serviceHistory || []).some(
      (service) => String(service.officerId || "") === String(req.user._id),
    );
    if (req.user.role !== "admin" && !officerHasServedCustomer) {
      return res.status(404).json({
        success: false,
        message: "Customer history not found",
      });
    }

    return res.json({
      success: true,
      membership: serializeMembership(membership),
    });
  } catch (error) {
    console.error("Load secure customer history failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load customer history",
    });
  }
});

module.exports = router;
