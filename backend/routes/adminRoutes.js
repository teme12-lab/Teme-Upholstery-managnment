const express = require("express");
const router = express.Router();
const User = require("../models/User");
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

module.exports = router;
