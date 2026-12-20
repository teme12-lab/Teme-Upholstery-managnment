const mongoose = require("mongoose");

const CustomerMembershipSchema = new mongoose.Schema(
  {
    customerKey: { type: String, required: true, unique: true, trim: true },
    memberId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    membershipSince: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

module.exports = mongoose.model("CustomerMembership", CustomerMembershipSchema);
