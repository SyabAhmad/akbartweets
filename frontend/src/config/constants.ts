// Frontend Configuration
export const CONFIG = {
  APP_NAME: "AkbarPlatform",
  VERSION: "1.0.0",
  API_BASE_URL:
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api",
  FRONTEND_URL: process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000",
  NODE_ENV: process.env.NODE_ENV || "development",
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  POSTS: "/posts",
  VIDEOS: "/videos",
  ARTICLES: "/articles",
  MESSAGES: "/messages",
  USERS: "/users",
  HEALTH: "/health",
} as const;

// Validation Constants
export const VALIDATION = {
  POST_MAX_LENGTH: 500, // Microblog posts
  USERNAME_MIN_LENGTH: 1,
  USERNAME_MAX_LENGTH: 50,
  TITLE_MAX_LENGTH: 100,
  DESCRIPTION_MAX_LENGTH: 500,
} as const;

// UI Constants
export const UI = {
  DEFAULT_USERNAME: "Anonymous",
  POST_PLACEHOLDER: "What's on your mind?",
  LOADING_TEXT: "Loading...",
  POSTING_TEXT: "Posting...",
  NO_POSTS_MESSAGE: "No posts yet. Be the first to share something!",
} as const;
