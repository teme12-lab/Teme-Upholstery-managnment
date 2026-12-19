const express = require("express");
const {
  createCustomDesignRequest,
  uploadDesignPhoto,
} = require("../controllers/customDesignRequestController");

const router = express.Router();

router.post("/", uploadDesignPhoto, createCustomDesignRequest);

module.exports = router;
