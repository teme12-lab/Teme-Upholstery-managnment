const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    reason: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    amount: { type: Number, required: true, min: 0 },
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Expense", ExpenseSchema);
