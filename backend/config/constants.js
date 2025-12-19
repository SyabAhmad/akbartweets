// Backend Configuration
const CONFIG = {
  APP_NAME: "AkbarPlatform",
  VERSION: "1.0.0",
  PORT: process.env.PORT || 5000,
  MONGODB_URI:
    process.env.MONGODB_URI || "mongodb://localhost:27017/akbarplatform",
  API_BASE_URL: "/api",
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:3000",
  NODE_ENV: process.env.NODE_ENV || "development",
};

// API Routes
const API_ROUTES = {
  POSTS: "/posts",
  VIDEOS: "/videos",
  ARTICLES: "/articles",
  MESSAGES: "/messages",
  USERS: "/users",
  HEALTH: "/health",
};

// Validation Constants
const VALIDATION = {
  POST_MAX_LENGTH: 500, // Microblog posts
  USERNAME_MIN_LENGTH: 1,
  USERNAME_MAX_LENGTH: 50,
  TITLE_MAX_LENGTH: 100,
  DESCRIPTION_MAX_LENGTH: 500,
};

// Database Collections
const COLLECTIONS = {
  POSTS: "posts",
  VIDEOS: "videos",
  ARTICLES: "articles",
  MESSAGES: "messages",
  USERS: "users",
  SUBSCRIPTIONS: "subscriptions",
  TRAFFIC: "traffic",
};

module.exports = {
  CONFIG,
  API_ROUTES,
  VALIDATION,
  COLLECTIONS,
};
