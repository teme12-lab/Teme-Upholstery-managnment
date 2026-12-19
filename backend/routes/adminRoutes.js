const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/User");
const Order = require("../models/Order");
const Expense = require("../models/Expense");
const requireAuth = require("../middleware/requireAuth");
const requireAdmin = require("../middleware/requireAdmin");

router.use(requireAuth, requireAdmin);

router.get("/officers", async (req, res) => {
  try {
    const officers = await User.find({ role: "officer" })
      .select("_id name phone role")
      .sort({ name: 1, phone: 1 });

    return res.json({ success: true, officers });
  } catch (error) {
    console.error("Load officers failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load officer accounts",
    });
  }
});

router.delete("/officers/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid officer account",
      });
    }

    const officer = await User.findOne({
      _id: req.params.id,
      role: "officer",
    }).select("_id name phone");
    if (!officer) {
      return res.status(404).json({
        success: false,
        message: "Officer account not found",
      });
    }

    const officerName = officer.name || officer.phone || "Former officer";
    await Promise.all([
      Order.updateMany(
        { receivedBy: officer._id },
        {
          $set: {
            receivedByName: officerName,
            receivedByPhone: officer.phone || "",
          },
        },
      ),
      Expense.updateMany(
        { recordedBy: officer._id },
        {
          $set: {
            recordedByName: officerName,
            recordedByPhone: officer.phone || "",
          },
        },
      ),
    ]);

    const deletion = await User.deleteOne({ _id: officer._id, role: "officer" });
    if (!deletion.deletedCount) {
      return res.status(404).json({
        success: false,
        message: "Officer account no longer exists",
      });
    }
    return res.json({
      success: true,
      message: "Officer account removed; order and expense history was retained",
    });
  } catch (error) {
    console.error("Remove officer account failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to remove the officer account",
    });
  }
});

module.exports = router;
