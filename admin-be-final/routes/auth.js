const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/authenticateToken");
const authController = require("../controllers/authController");

router.post("/login", authController.login);
router.post("/register", authController.register);
router.get("/me", authenticateToken, authController.getMyProfile);

module.exports = router;
