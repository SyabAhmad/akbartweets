# AkbarTweets Frontend

A Twitter-like application built with Next.js 15, TypeScript, and Tailwind CSS.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/            # Reusable React components
│   ├── TweetForm.tsx     # Form for creating tweets
│   ├── TweetCard.tsx     # Individual tweet display
│   ├── TweetsList.tsx    # List of tweets with loading states
│   └── index.ts          # Component exports
├── hooks/                 # Custom React hooks
│   └── useTweets.ts      # Hook for tweet operations
├── layouts/               # Layout components
│   └── MainLayout.tsx    # Main application layout
├── services/              # API service functions
│   └── tweetService.ts   # Tweet API calls
├── types/                 # TypeScript type definitions
│   └── tweet.ts          # Tweet interface
└── utils/                 # Utility functions
    └── dateUtils.ts      # Date formatting utilities
```

## Features

- **Create Tweets**: Post tweets with author name and content (280 char limit)
- **View Tweets**: Display all tweets in chronological order
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Real-time Updates**: Automatic refresh after posting
- **Loading States**: Skeleton loading for better UX
- **Error Handling**: User-friendly error messages

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Integration

The frontend communicates with a backend API running on `http://localhost:5000`. Make sure the backend is running before using the app.

### API Endpoints Used:

- `GET /api/tweets` - Fetch all tweets
- `POST /api/tweets` - Create a new tweet

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management
- **Fetch API** - HTTP requests
