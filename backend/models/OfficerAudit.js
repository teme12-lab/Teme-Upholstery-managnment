const mongoose = require("mongoose");

const OfficerAuditSchema = new mongoose.Schema(
  {
    officerId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    officerName: { type: String, required: true, trim: true },
    officerPhone: { type: String, trim: true, default: "" },
    periodStart: { type: Date, default: null },
    closedAt: { type: Date, required: true },
    orderCount: { type: Number, default: 0 },
    completedCount: { type: Number, default: 0 },
    agreedTotal: { type: Number, default: 0 },
    collectedTotal: { type: Number, default: 0 },
    expenseCount: { type: Number, default: 0 },
    expenseTotal: { type: Number, default: 0 },
    openingBalance: { type: Number, default: 0 },
    closingBalance: { type: Number, default: 0 },
    netTotal: { type: Number, default: 0 },
    closedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    closedByName: { type: String, trim: true, default: "" },
  },
  { timestamps: true },
);

OfficerAuditSchema.index({ officerId: 1, closedAt: -1 }, { unique: true });

module.exports = mongoose.model("OfficerAudit", OfficerAuditSchema);
