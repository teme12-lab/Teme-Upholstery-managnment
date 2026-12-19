const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");
const {
  createOrder,
  getOrders,
  updateOrderStatus,
  uploadOrderPhotos,
} = require("../controllers/orderController");

router.use(requireAuth);
router.get("/", getOrders);
router.post("/", uploadOrderPhotos, createOrder);
router.patch("/:id/status", uploadOrderPhotos, updateOrderStatus);

module.exports = router;
