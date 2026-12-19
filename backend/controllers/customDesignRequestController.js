const multer = require("multer");
const nodemailer = require("nodemailer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const { cloudinary } = require("../config/cloudinary");
const CustomDesignRequest = require("../models/CustomDesignRequest");

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "custom-design-requests",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 1200, crop: "limit", quality: "auto" }],
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 3 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      return callback(new Error("Please upload a JPG, PNG, or WebP image."));
    }

    callback(null, true);
  },
});

exports.uploadDesignPhoto = (req, res, next) => {
  upload.single("designPhoto")(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message:
          error.code === "LIMIT_FILE_SIZE"
            ? "Please choose an image smaller than 3 MB."
            : error.message,
      });
    }

    next();
  });
};

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.createCustomDesignRequest = async (req, res) => {
  const { name, phone, address, details } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof phone !== "string" ||
    !phone.trim() ||
    typeof address !== "string" ||
    !address.trim() ||
    typeof details !== "string" ||
    !details.trim() ||
    name.trim().length > 100 ||
    phone.trim().length > 30 ||
    address.trim().length > 300 ||
    details.trim().length > 2000 ||
    !req.file?.path
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide your name, phone number, delivery address, design details, and a reference photo.",
    });
  }

  try {
    const request = await CustomDesignRequest.create({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      details: details.trim(),
      imageUrl: req.file.path,
    });

    res.status(201).json({
      success: true,
      message: "Your custom design request was received.",
      requestId: request.id,
    });

    setImmediate(async () => {
      try {
        await transporter.sendMail({
          from: `"Akberet Collection" <${process.env.EMAIL_USER}>`,
          to: process.env.ADMIN_EMAIL,
          subject: `New custom design request from ${name.trim().replace(/[\r\n]/g, " ")}`,
          text: [
            `Name: ${name.trim()}`,
            `Phone: ${phone.trim()}`,
            `Delivery address: ${address.trim()}`,
            "",
            "Design details:",
            details.trim(),
            "",
            `Reference photo: ${req.file.path}`,
          ].join("\n"),
          html: `
            <h1>New custom design request</h1>
            <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone.trim())}</p>
            <p><strong>Delivery address:</strong> ${escapeHtml(address.trim())}</p>
            <p><strong>Design details:</strong></p>
            <p>${escapeHtml(details.trim()).replace(/\n/g, "<br>")}</p>
            <p><a href="${escapeHtml(req.file.path)}">View reference photo</a></p>
          `,
        });
      } catch (error) {
        console.error("Custom design request email failed:", error.message);
      }
    });
  } catch (error) {
    console.error("Custom design request failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "We could not save your request. Please try again.",
    });
  }
};
