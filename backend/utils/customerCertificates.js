const CustomerMembership = require("../models/CustomerMembership");
const {
  ensureCustomerMembership,
  normalizeCustomerName,
} = require("./customerMembership");

const CERTIFICATE_TEMPLATE_VERSION = 1;

async function recordCompletedOrder(order) {
  if (!order || order.status !== "completed" || !order.completedAt) {
    throw new Error("Only completed orders can receive a customer certificate");
  }

  let membership = order.customerMemberId
    ? await CustomerMembership.findOne({ memberId: order.customerMemberId })
    : null;
  if (membership && normalizeCustomerName(membership.name) !== normalizeCustomerName(order.customerName)) {
    membership = null;
  }
  if (!membership) {
    membership = await ensureCustomerMembership({
      name: order.customerName,
      phone: order.customerPhone,
    });
  }
  order.customerMemberId = membership.memberId;
  const certificateWasIssued = Boolean(membership.certificateIssuedAt);
  const completedAt = new Date(order.completedAt);
  const historyEntry = {
    orderId: order._id,
    vehicleModel: order.vehicleModel || "",
    vehiclePlate: order.vehiclePlate || "",
    services: Array.isArray(order.services) ? order.services : [],
    completedAt,
    officerId: order.receivedBy,
    officerName: order.receivedByName || "",
  };

  const updatedMembership = await CustomerMembership.findOneAndUpdate(
    {
      _id: membership._id,
      "serviceHistory.orderId": { $ne: order._id },
    },
    {
      $push: { serviceHistory: historyEntry },
      $min: {
        firstServiceAt: completedAt,
        certificateIssuedAt: completedAt,
      },
      $set: { certificateTemplateVersion: CERTIFICATE_TEMPLATE_VERSION },
    },
    { new: true, runValidators: true },
  );
  membership = updatedMembership || await CustomerMembership.findById(membership._id);

  if (!membership) throw new Error("Customer membership could not be loaded");
  let profileChanged = false;
  const customerName = String(order.customerName || "").trim();
  const customerPhone = String(order.customerPhone || "").trim();
  if (customerName && membership.name !== customerName) {
    membership.name = customerName;
    profileChanged = true;
  }
  if (customerPhone && membership.phone !== customerPhone) {
    membership.phone = customerPhone;
    profileChanged = true;
  }
  if (!membership.qrToken || profileChanged) {
    await membership.save();
  }

  return {
    membership,
    certificateGenerated: !certificateWasIssued,
  };
}

function serializeMembership(membership) {
  const serviceHistory = (membership.serviceHistory || [])
    .map((service) => ({
      orderId: String(service.orderId),
      vehicleModel: service.vehicleModel || "",
      vehiclePlate: service.vehiclePlate || "",
      services: Array.isArray(service.services) ? service.services : [],
      completedAt: service.completedAt,
      officerName: service.officerName || "",
      officerId: service.officerId ? String(service.officerId) : "",
    }))
    .sort((left, right) => new Date(left.completedAt) - new Date(right.completedAt));
  const latestCompletedService = serviceHistory[serviceHistory.length - 1] || null;

  return {
    _id: String(membership._id),
    memberId: membership.memberId,
    name: membership.name || "",
    phone: membership.phone || "",
    qrToken: membership.qrToken,
    firstServiceAt: membership.firstServiceAt || serviceHistory[0]?.completedAt || null,
    certificateIssuedAt: membership.certificateIssuedAt || null,
    certificateTemplateVersion: membership.certificateTemplateVersion || CERTIFICATE_TEMPLATE_VERSION,
    firstCompletedService: serviceHistory[0] || null,
    latestCompletedService,
    serviceHistory,
  };
}

module.exports = {
  recordCompletedOrder,
  serializeMembership,
};
