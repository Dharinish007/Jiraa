const express = require("express");
const router = express.Router();

const { register, login, getMe } = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

// POST /api/auth/register — Public
router.post("/register", register);

// POST /api/auth/login — Public
router.post("/login", login);

// GET /api/auth/me — Protected (requires valid JWT)
router.get("/me", protect, getMe);

module.exports = router;
