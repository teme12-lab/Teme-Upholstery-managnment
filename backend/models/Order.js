const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    customerPhone: { type: String, required: true, trim: true },
    vehiclePlate: { type: String, required: true, trim: true },
    vehicleModel: { type: String, required: true, trim: true },
    services: { type: [String], required: true },
    colorPreference: { type: String, required: true, trim: true },
    designPreference: { type: String, trim: true, default: "" },
    totalPrice: { type: Number, required: true, min: 0 },
    advancePayment: { type: Number, required: true, min: 0 },
    remainingBalance: { type: Number, required: true, min: 0 },
    deliveryDate: { type: Date, required: true },
    customerProperty: { type: String, trim: true, default: "" },
    customerProperties: { type: [String], default: [] },
    beforePhotos: { type: [String], required: true },
    completionPhotos: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["received", "in_progress", "completed"],
      default: "received",
    },
    completedAt: { type: Date },
    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", OrderSchema);
