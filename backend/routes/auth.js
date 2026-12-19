const express = require("express");
const router = express.Router();

const jwt = require("jsonwebtoken");
const User = require("../models/User");

/* =========================
   TEST ROUTE
========================= */
router.get("/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "✅ AUTH ROUTE WORKING",
  });
});

async function registerAccount(req, res, role, secretName) {
  try {
    const { name, phone, password, adminKey } = req.body;
    const normalizedName = typeof name === "string" ? name.trim() : "";
    const normalizedPhone = typeof phone === "string" ? phone.replace(/[\s()-]/g, "") : "";
    const accountLabel = role === "admin" ? "Main admin" : "Officer";

    if (!normalizedName || !normalizedPhone || !password || !adminKey) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (normalizedName.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Name must be 100 characters or fewer",
      });
    }

    if (!/^\+?\d{7,15}$/.test(normalizedPhone)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid phone number",
      });
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    if (!process.env[secretName]) {
      return res.status(503).json({
        success: false,
        message: `${accountLabel} registration is not configured`,
      });
    }

    if (adminKey !== process.env[secretName]) {
      return res.status(403).json({
        success: false,
        message: "Invalid registration secret",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(503).json({
        success: false,
        message: "Authentication is not configured",
      });
    }

    const exists = await User.findOne({
      $or: [{ phone: normalizedPhone }, { username: normalizedPhone }],
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "An account with this phone number already exists",
      });
    }

    const newUser = await User.create({
      username: normalizedPhone,
      name: normalizedName,
      phone: normalizedPhone,
      password,
      role,
    });

    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    return res.status(201).json({
      success: true,
      message: `${accountLabel} account created successfully`,
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        phone: newUser.phone,
        role: newUser.role,
      },
    });
  } catch (err) {
    console.error(`❌ ${role.toUpperCase()} REGISTER ERROR:`, err);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}

router.post("/register", (req, res) =>
  registerAccount(req, res, "officer", "ADMIN_SECRET_KEY"),
);

router.post("/admin/register", (req, res) =>
  registerAccount(req, res, "admin", "MAIN_ADMIN_SECRET_KEY"),
);

/* =========================
   LOGIN ADMIN
========================= */
router.post("/login", async (req, res) => {
  try {
    const { phone, password } = req.body;
    const loginId = typeof phone === "string" ? phone.replace(/[\s()-]/g, "") : "";

    if (!loginId || typeof password !== "string" || !password) {
      return res.status(400).json({
        success: false,
        message: "Phone number and password are required",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(503).json({
        success: false,
        message: "Authentication is not configured",
      });
    }

    const user = await User.findOne({
      $or: [{ phone: loginId }, { username: loginId }],
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name || "",
        phone: user.phone || user.username,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("❌ LOGIN ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;
