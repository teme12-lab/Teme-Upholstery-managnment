const multer = require("multer");
const Order = require("../models/Order");
const { storage } = require("../config/cloudinary");

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 8,
  },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith("image/")) {
      return callback(new Error("Only image files are allowed"));
    }

    return callback(null, true);
  },
});

exports.uploadOrderPhotos = upload.fields([
  { name: "vehiclePhotos", maxCount: 8 },
  { name: "completionPhotos", maxCount: 8 },
]);

exports.createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      vehiclePlate,
      vehicleModel,
      services,
      colorPreference,
      designPreference,
      totalPrice,
      advancePayment,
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
    const advance = Number(advancePayment);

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
      !Number.isFinite(total) ||
      !Number.isFinite(advance) ||
      total < 0 ||
      advance < 0 ||
      advance > total ||
      Number.isNaN(new Date(deliveryDate).getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Complete the required fields and add a vehicle photo",
      });
    }

    const order = await Order.create({
      customerName,
      customerPhone,
      vehiclePlate,
      vehicleModel,
      services: parsedServices,
      colorPreference,
      designPreference,
      totalPrice: total,
      advancePayment: advance,
      remainingBalance: total - advance,
      deliveryDate,
      customerProperty: parsedProperties.join("\n"),
      customerProperties: parsedProperties,
      beforePhotos: photos.map((photo) => photo.path),
      receivedBy: req.user._id,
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
  try {
    const { status } = req.body;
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
    if (order.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "A completed order cannot be changed",
      });
    }

    const photos = (req.files && req.files.completionPhotos) || [];
    if (status === "completed" && photos.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Add at least one completion photo before finishing the order",
      });
    }

    if (photos.length) {
      order.completionPhotos.push(...photos.map((photo) => photo.path));
    }
    order.status = status;
    if (status === "completed") order.completedAt = new Date();
    await order.save();

    return res.json({ success: true, order });
  } catch (error) {
    console.error("Update vehicle order failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update this order",
    });
  }
};
