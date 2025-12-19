// Shared Constants for AkbarTweets Project
// This file contains constants used across both frontend and backend

export const SHARED_CONFIG = {
  APP_NAME: 'AkbarTweets',
  VERSION: '1.0.0',
  DESCRIPTION: 'A Twitter-like application built with Next.js and Node.js',

  // API
  DEFAULT_BACKEND_PORT: 5000,
  DEFAULT_FRONTEND_PORT: 3000,
  API_BASE_PATH: '/api',

  // Database
  DEFAULT_DB_NAME: 'akbartweets',

  // Validation
  TWEET_MAX_LENGTH: 280,
  USERNAME_MIN_LENGTH: 1,
  USERNAME_MAX_LENGTH: 50,

  // UI
  DEFAULT_USERNAME: 'Anonymous',
  TWEET_PLACEHOLDER: "What's happening?",
  LOADING_TEXT: 'Loading...',
  POSTING_TEXT: 'Posting...',
  NO_TWEETS_MESSAGE: 'No tweets yet. Be the first to tweet!',

  // Routes
  API_ROUTES: {
    TWEETS: '/tweets',
    HEALTH: '/health',
  },

  // Collections
  COLLECTIONS: {
    TWEETS: 'tweets',
    USERS: 'users',
  },
} as const;