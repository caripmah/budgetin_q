const express = require("express");
const router = express.Router();
const budgetController = require("../controllers/budgetController");
const authenticateToken = require("../middleware/authenticateToken");

router.get("/", authenticateToken, budgetController.getAllBudgets);
router.post("/", authenticateToken, budgetController.createBudget);
router.put("/:id", authenticateToken, budgetController.updateBudget);
router.delete("/:id", authenticateToken, budgetController.deleteBudget);

module.exports = router;
