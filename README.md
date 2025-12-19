# AkbarPlatform

A comprehensive platform for creators, innovators, and communities. Share posts, videos, articles, and connect with like-minded people.

## Features

- 🔐 User Authentication (Register/Login)
- 📝 Create and share posts
- 🎥 Video content support
- 📄 Article publishing
- 💬 Messaging system
- 📊 Traffic analytics
- 💰 Subscription/paid features

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, JWT Authentication
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Database**: MongoDB with Mongoose ODM

## Setup

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. **Clone and navigate to backend directory:**

   ```bash
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Environment Configuration:**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your configuration:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/akbarplatform
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start the backend server:**
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Environment Configuration:**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration:

   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
   NEXT_PUBLIC_FRONTEND_URL=http://localhost:3000
   NEXT_PUBLIC_NODE_ENV=development
   ```

4. **Start the frontend development server:**
   ```bash
   npm run dev
   ```

## Environment Variables

### Backend (.env)

| Variable      | Description               | Default                                   | Production Example                                          |
| ------------- | ------------------------- | ----------------------------------------- | ----------------------------------------------------------- |
| `PORT`        | Server port               | `5000`                                    | `5000`                                                      |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/akbarplatform` | `mongodb+srv://user:pass@cluster.mongodb.net/akbarplatform` |
| `JWT_SECRET`  | JWT signing secret        | `your-secret-key`                         | `your-production-jwt-secret-key-minimum-32-characters`      |
| `NODE_ENV`    | Environment mode          | `development`                             | `production`                                                |
| `CORS_ORIGIN` | Allowed CORS origin       | `http://localhost:3000`                   | `https://yourdomain.com`                                    |

### Frontend (.env.local)

| Variable                   | Description      | Default                     | Production Example               |
| -------------------------- | ---------------- | --------------------------- | -------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Backend API URL  | `http://localhost:5000/api` | `https://api.yourdomain.com/api` |
| `NEXT_PUBLIC_FRONTEND_URL` | Frontend URL     | `http://localhost:3000`     | `https://yourdomain.com`         |
| `NEXT_PUBLIC_NODE_ENV`     | Environment mode | `development`               | `production`                     |

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (requires auth)

### Posts

- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post (requires auth)

## Development

### Available Scripts

**Backend:**

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend:**

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Project Structure

```
akbarplatform/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   └── index.js
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── config/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   ├── .env.local
│   ├── .env.example
│   └── next.config.ts
└── README.md
```

## Production Deployment

1. **Set environment variables** in your hosting platform
2. **Update MongoDB URI** to production database
3. **Set strong JWT secret** (minimum 32 characters)
4. **Configure CORS origin** to your domain
5. **Enable HTTPS** in production

### Example Production Environment Variables

**Backend:**

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/akbarplatform
JWT_SECRET=your-very-secure-jwt-secret-key-at-least-32-characters-long
CORS_ORIGIN=https://yourdomain.com
```

**Frontend:**

```env
NEXT_PUBLIC_API_BASE_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_FRONTEND_URL=https://yourdomain.com
NEXT_PUBLIC_NODE_ENV=production
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
