const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const { CONFIG, API_ROUTES } = require("./config/constants");

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: CONFIG.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

// MongoDB connection
mongoose
  .connect(CONFIG.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: `Welcome to ${CONFIG.APP_NAME} Backend API`,
    version: CONFIG.VERSION,
  });
});

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/posts", require("./routes/posts"));

// Start server
app.listen(CONFIG.PORT, () => {
  console.log(`Server running on port ${CONFIG.PORT}`);
});
