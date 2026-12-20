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
    advanceAccepted: { type: Boolean, default: false },
    advancePayment: { type: Number, required: true, min: 0 },
    advancePaymentMethod: {
      type: String,
      enum: ["cash", "bank_transfer", ""],
      default: "",
    },
    amountReceived: { type: Number, default: 0, min: 0 },
    paymentHistory: [
      {
        kind: { type: String, enum: ["advance", "final"], required: true },
        amount: { type: Number, required: true, min: 0 },
        method: { type: String, enum: ["cash", "bank_transfer"], required: true },
        receivedAt: { type: Date, default: Date.now },
      },
    ],
    remainingBalance: { type: Number, required: true, min: 0 },
    deliveryDate: { type: Date, required: true },
    customerProperty: { type: String, trim: true, default: "" },
    customerProperties: { type: [String], default: [] },
    beforePhotos: { type: [String], required: true },
    beforePhotoPublicIds: { type: [String], default: [] },
    completionPhotos: { type: [String], default: [] },
    completionPhotoPublicIds: { type: [String], default: [] },
    customerInterviewUrl: { type: String, trim: true, default: "" },
    customerInterviewPublicId: { type: String, trim: true, default: "" },
    customerMemberId: { type: String, trim: true, default: "" },
    status: {
      type: String,
      enum: ["received", "in_progress", "completed"],
      default: "received",
    },
    completedAt: { type: Date },
    finalPaymentReceived: { type: Boolean, default: false },
    finalPaymentMethod: {
      type: String,
      enum: ["cash", "bank_transfer", ""],
      default: "",
    },
    customerComment: { type: String, trim: true, default: "" },
    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receivedByName: { type: String, trim: true, default: "" },
    receivedByPhone: { type: String, trim: true, default: "" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", OrderSchema);
