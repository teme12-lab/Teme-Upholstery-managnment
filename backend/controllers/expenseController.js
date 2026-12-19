const Expense = require("../models/Expense");

exports.getExpenses = async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { recordedBy: req.user._id };
    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
    return res.json({ success: true, expenses });
  } catch (error) {
    console.error("Load expenses failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load expenses",
    });
  }
};

exports.createExpense = async (req, res) => {
  try {
    const { name, reason, date, amount } = req.body;
    const parsedAmount = Number(amount);

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof reason !== "string" ||
      !reason.trim() ||
      !date ||
      Number.isNaN(new Date(date).getTime()) ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter an expense name, reason, date, and positive amount",
      });
    }

    const expense = await Expense.create({
      name: name.trim(),
      reason: reason.trim(),
      date,
      amount: parsedAmount,
      recordedBy: req.user._id,
      recordedByName: req.user.name || "",
      recordedByPhone: req.user.phone || "",
    });

    return res.status(201).json({ success: true, expense });
  } catch (error) {
    console.error("Create expense failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to save this expense",
    });
  }
};
