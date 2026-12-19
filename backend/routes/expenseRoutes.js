const express = require("express");
const router = express.Router();
const requireAuth = require("../middleware/requireAuth");
const { createExpense, getExpenses } = require("../controllers/expenseController");

router.use(requireAuth);
router.get("/", getExpenses);
router.post("/", createExpense);

module.exports = router;
