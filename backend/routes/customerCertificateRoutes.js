const express = require("express");
const Order = require("../models/Order");
const CustomerMembership = require("../models/CustomerMembership");
const requireAuth = require("../middleware/requireAuth");
const {
  customerKeyFromPhone,
  ensureCustomerMembership,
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
  "receivedBy",
  "receivedByName",
].join(" ");

router.use(requireAuth);

async function loadCompletedOrders() {
  return Order.find({ status: "completed" })
    .select(COMPLETED_ORDER_FIELDS)
    .sort({ completedAt: 1, _id: 1 })
    .lean();
}

async function populateMembershipHistory(membership, completedOrders) {
  const relatedOrders = completedOrders.filter(
    (order) => customerKeyFromPhone(order.customerPhone) === membership.customerKey,
  );
  let currentMembership = membership;
  let certificateGenerated = false;

  for (const order of relatedOrders) {
    const result = await recordCompletedOrder(order);
    currentMembership = result.membership;
    certificateGenerated = certificateGenerated || result.certificateGenerated;
  }

  return { membership: currentMembership, certificateGenerated };
}

router.get("/", async (req, res) => {
  try {
    const completedOrders = await loadCompletedOrders();
    const visibleOrders = req.user.role === "admin"
      ? completedOrders
      : completedOrders.filter((order) => String(order.receivedBy) === String(req.user._id));
    const visibleCustomerKeys = new Set(
      visibleOrders.map((order) => customerKeyFromPhone(order.customerPhone)).filter(Boolean),
    );
    const latestOrderByKey = new Map();
    for (const order of visibleOrders) {
      const key = customerKeyFromPhone(order.customerPhone);
      if (key) latestOrderByKey.set(key, order);
    }

    const memberships = [];
    for (const customerKey of visibleCustomerKeys) {
      const order = latestOrderByKey.get(customerKey);
      const membership = await ensureCustomerMembership({
        name: order.customerName,
        phone: order.customerPhone,
      });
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
    const membership = await ensureCustomerMembership({
      name: order.customerName,
      phone: order.customerPhone,
    });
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
