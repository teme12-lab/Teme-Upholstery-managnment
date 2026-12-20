const multer = require("multer");
const Order = require("../models/Order");
const CustomerMembership = require("../models/CustomerMembership");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const { cloudinary } = require("../config/cloudinary");
const { createCustomerMembershipProfile } = require("../utils/customerMembership");
const {
  recordCompletedOrder,
  serializeMembership,
} = require("../utils/customerCertificates");

const storage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => file.fieldname === "customerInterview"
    ? {
        folder: "teme-upholstery/interviews",
        resource_type: "video",
        allowed_formats: ["mp4", "webm", "mov"],
      }
    : {
        folder: "bookings",
        allowed_formats: ["jpg", "jpeg", "png"],
        transformation: [{ width: 800, crop: "limit", quality: "auto" }],
      },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 9,
  },
  fileFilter: (req, file, callback) => {
    const isInterview = file.fieldname === "customerInterview";
    if (isInterview ? !file.mimetype.startsWith("video/") : !file.mimetype.startsWith("image/")) {
      return callback(new Error(isInterview ? "Only video files are allowed for customer interviews" : "Only image files are allowed"));
    }

    return callback(null, true);
  },
});

exports.uploadOrderPhotos = upload.fields([
  { name: "vehiclePhotos", maxCount: 8 },
  { name: "completionPhotos", maxCount: 8 },
  { name: "customerInterview", maxCount: 1 },
]);

function getPaymentTotals(order) {
  const total = Math.max(Number(order.totalPrice) || 0, 0);
  const paymentHistoryTotal = (order.paymentHistory || []).reduce(
    (sum, payment) => sum + Number(payment.amount || 0),
    0,
  );
  const balanceBasedTotal = order.remainingBalance == null
    ? 0
    : Math.max(total - Number(order.remainingBalance || 0), 0);
  const recordedReceived = Math.max(
    Number(order.amountReceived || 0),
    Number(order.advancePayment || 0),
    paymentHistoryTotal,
  );
  const received = Math.min(total, recordedReceived > 0 ? recordedReceived : balanceBasedTotal);

  return { received, due: Math.max(total - received, 0) };
}

exports.createOrder = async (req, res) => {
  let createdMembership = null;
  try {
    const {
      customerName,
      customerPhone,
      customerMemberId,
      vehiclePlate,
      vehicleModel,
      services,
      colorPreference,
      designPreference,
      totalPrice,
      advanceAccepted,
      advancePayment,
      advancePaymentMethod,
      deliveryDate,
      customerProperties,
    } = req.body;

    let parsedServices;
    try {
      parsedServices = JSON.parse(services);
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: "Select at least one requested service",
      });
    }

    let parsedProperties = [];
    try {
      parsedProperties = JSON.parse(customerProperties || "[]");
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: "Vehicle property entries must be a valid list",
      });
    }

    if (
      !Array.isArray(parsedProperties) ||
      parsedProperties.some((property) => typeof property !== "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "Vehicle property entries must be text values",
      });
    }

    parsedProperties = parsedProperties
      .map((property) => property.trim())
      .filter(Boolean);

    const photos = (req.files && req.files.vehiclePhotos) || [];
    const total = Number(totalPrice);
    const advance = Number(advancePayment || 0);
    const hasAdvance = advanceAccepted === "true" || advanceAccepted === true;
    const validAdvanceFlag =
      advanceAccepted === "true" ||
      advanceAccepted === "false" ||
      typeof advanceAccepted === "boolean";
    const validPaymentMethod = ["cash", "bank_transfer"].includes(advancePaymentMethod);

    if (
      !customerName ||
      !customerPhone ||
      !vehiclePlate ||
      !vehicleModel ||
      !colorPreference ||
      !deliveryDate ||
      !Array.isArray(parsedServices) ||
      parsedServices.length === 0 ||
      photos.length === 0 ||
      !validAdvanceFlag ||
      !Number.isFinite(total) ||
      !Number.isFinite(advance) ||
      total <= 0 ||
      advance < 0 ||
      advance > total ||
      (hasAdvance && (advance <= 0 || !validPaymentMethod)) ||
      (!hasAdvance && advance !== 0) ||
      Number.isNaN(new Date(deliveryDate).getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Complete the required fields and add a vehicle photo",
      });
    }

    const selectedMembership = customerMemberId
      ? await CustomerMembership.findOne({ memberId: customerMemberId })
      : null;
    if (customerMemberId && !selectedMembership) {
      return res.status(400).json({
        success: false,
        message: "Selected customer profile was not found",
      });
    }

    const resolvedCustomerName = selectedMembership?.name || customerName;
    const resolvedCustomerPhone = selectedMembership?.phone || customerPhone;
    if (!selectedMembership) {
      createdMembership = await createCustomerMembershipProfile({
        name: resolvedCustomerName,
        phone: resolvedCustomerPhone,
      });
    }

    const order = await Order.create({
      customerName: resolvedCustomerName,
      customerPhone: resolvedCustomerPhone,
      customerMemberId: selectedMembership?.memberId || createdMembership.memberId,
      vehiclePlate,
      vehicleModel,
      services: parsedServices,
      colorPreference,
      designPreference,
      totalPrice: total,
      advanceAccepted: hasAdvance,
      advancePayment: hasAdvance ? advance : 0,
      advancePaymentMethod: hasAdvance ? advancePaymentMethod : "",
      amountReceived: hasAdvance ? advance : 0,
      paymentHistory: hasAdvance
        ? [{ kind: "advance", amount: advance, method: advancePaymentMethod }]
        : [],
      remainingBalance: total - (hasAdvance ? advance : 0),
      deliveryDate,
      customerProperty: parsedProperties.join("\n"),
      customerProperties: parsedProperties,
      beforePhotos: photos.map((photo) => photo.path),
      beforePhotoPublicIds: photos.map((photo) => photo.public_id).filter(Boolean),
      receivedBy: req.user._id,
      receivedByName: req.user.name || "",
      receivedByPhone: req.user.phone || "",
    });

    return res.status(201).json({ success: true, order });
  } catch (error) {
    console.error("Create vehicle order failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to save this order",
    });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { receivedBy: req.user._id };
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  } catch (error) {
    console.error("Load vehicle orders failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load orders",
    });
  }
};

exports.updateOrderStatus = async (req, res) => {
  let orderWasCompleted = false;
  try {
    const { status, paymentReceived, paymentMethod, customerComment } = req.body;
    if (!["in_progress", "completed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Choose a valid order status",
      });
    }

    const filter = { _id: req.params.id };
    if (req.user.role !== "admin") filter.receivedBy = req.user._id;

    const order = await Order.findOne(filter);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }
    if (order.status === "completed" && status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "A completed order cannot be changed",
      });
    }
    if (order.status === "completed") {
      orderWasCompleted = true;
      const { membership } = await recordCompletedOrder(order);
      if (order.customerMemberId !== membership.memberId) {
        order.customerMemberId = membership.memberId;
        await order.save();
      }
      return res.json({
        success: true,
        order,
        membership: serializeMembership(membership),
        certificateGenerated: false,
      });
    }

    const photos = (req.files && req.files.completionPhotos) || [];
    const interview = (req.files && req.files.customerInterview?.[0]) || null;
    if (status === "completed" && photos.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Add at least one completion photo before finishing the order",
      });
    }

    if (status === "completed") {
      if (paymentReceived !== "true" && paymentReceived !== "false") {
        return res.status(400).json({
          success: false,
          message: "Specify whether the outstanding payment was received",
        });
      }

      if (
        typeof customerComment !== "string" ||
        customerComment.trim().length > 1000
      ) {
        return res.status(400).json({
          success: false,
          message: "Customer comment must be 1000 characters or fewer",
        });
      }

      const { received, due } = getPaymentTotals(order);
      order.amountReceived = received;
      order.remainingBalance = due;

      if (paymentReceived === "true" && due > 0) {
        if (!["cash", "bank_transfer"].includes(paymentMethod)) {
          return res.status(400).json({
            success: false,
            message: "Choose how the outstanding payment was received",
          });
        }

        order.paymentHistory.push({
          kind: "final",
          amount: due,
          method: paymentMethod,
        });
        order.amountReceived = Math.min(Number(order.totalPrice), received + due);
        order.remainingBalance = 0;
        order.finalPaymentReceived = true;
        order.finalPaymentMethod = paymentMethod;
      }

      order.customerComment = customerComment.trim();
      if (interview) {
        order.customerInterviewUrl = interview.path;
        order.customerInterviewPublicId = interview.filename || "";
      }
    }

    if (photos.length) {
      order.completionPhotos.push(...photos.map((photo) => photo.path));
      order.completionPhotoPublicIds.push(...photos.map((photo) => photo.public_id).filter(Boolean));
    }
    order.status = status;
    if (status === "completed") order.completedAt = new Date();
    await order.save();

    if (status !== "completed") return res.json({ success: true, order });

    orderWasCompleted = true;
    const { membership, certificateGenerated } = await recordCompletedOrder(order);
    order.customerMemberId = membership.memberId;
    await order.save();
    return res.json({
      success: true,
      order,
      membership: serializeMembership(membership),
      certificateGenerated,
    });
  } catch (error) {
    console.error("Update vehicle order failed:", error);
    return res.status(500).json({
      success: false,
      message: orderWasCompleted
        ? "Order completed, but its customer certificate could not be prepared. Reopen the completed order to retry."
        : "Unable to update this order",
    });
  }
};
