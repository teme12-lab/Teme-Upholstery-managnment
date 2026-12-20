const mongoose = require("mongoose");

const CustomerServiceHistorySchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    vehicleModel: { type: String, trim: true, default: "" },
    vehiclePlate: { type: String, trim: true, default: "" },
    services: { type: [String], default: [] },
    completedAt: { type: Date, required: true },
    officerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    officerName: { type: String, trim: true, default: "" },
  },
  { _id: false },
);

const CustomerMembershipSchema = new mongoose.Schema(
  {
    customerKey: { type: String, required: true, unique: true, trim: true },
    memberId: { type: String, required: true, unique: true, trim: true },
    qrToken: { type: String, unique: true, sparse: true, trim: true },
    name: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "", index: true },
    membershipSince: { type: Date, default: Date.now },
    firstServiceAt: { type: Date },
    certificateIssuedAt: { type: Date },
    certificateTemplateVersion: { type: Number, default: 1 },
    serviceHistory: { type: [CustomerServiceHistorySchema], default: [] },
  },
  { timestamps: true },
);

module.exports = mongoose.model("CustomerMembership", CustomerMembershipSchema);
