// routes/authRoutes.js
const express = require("express");
const router = express.Router();

const { login, getProfile, updatePassword } = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");
const { loginLimiter } = require("../middlewares/rateLimitMiddleware");

// =============================
// Public routes
// =============================
router.post("/login", loginLimiter, login);

// =============================
// Protected routes
// =============================
router.get("/profile", authMiddleware, getProfile);
router.patch("/password/update", authMiddleware, updatePassword);

module.exports = router;
