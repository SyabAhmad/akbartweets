const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");
const auth = require("../middleware/auth");

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);

// Get profile route (protected)
router.get("/profile", auth, getProfile);

module.exports = router;
