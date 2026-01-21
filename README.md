# Gambling Authentication System

A complete authentication system with React frontend and Node.js/Express backend using JWT tokens and PostgreSQL.

## Tech Stack

- **Frontend**: React 18 with Vite, React Router, Axios, React Hook Form
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: JWT (access + refresh tokens), bcrypt for password hashing
- **Validation**: Zod (backend), React Hook Form (frontend)

## Features

- User registration with validation
- User login with JWT authentication
- Protected routes
- Access token refresh mechanism
- Password reset flow (simulated email - token logged to console)
- Persistent sessions across page refreshes
- Auto-redirect on 401 responses

## Project Structure

```
gambling-login/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── context/           # React context (AuthContext)
│   │   ├── pages/             # Page components
│   │   └── services/          # API service
│   └── package.json
├── server/                    # Express backend
│   ├── src/
│   │   ├── controllers/       # Request handlers
│   │   ├── middleware/        # Auth middleware
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   └── utils/             # JWT utilities
│   ├── prisma/                # Prisma schema
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

## Setup

### 1. Database Setup

Make sure PostgreSQL is running and create a database:

```sql
CREATE DATABASE gambling_auth;
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Configure environment (edit .env with your database URL)
cp .env.example .env

# Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev --name init

# Start the server
npm run dev
```

The server will start on http://localhost:3001

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The client will start on http://localhost:5173

## API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Create new user account | No |
| POST | `/api/auth/login` | Login and get tokens | No |
| POST | `/api/auth/logout` | Logout and invalidate token | No |
| POST | `/api/auth/refresh` | Get new access token | Cookie |
| POST | `/api/auth/password-reset-request` | Request password reset | No |
| POST | `/api/auth/password-reset` | Reset password with token | No |
| GET | `/api/auth/me` | Get current user | Yes |

## Token Strategy

- **Access Token**: 15 minutes expiry, stored in memory (not localStorage for security)
- **Refresh Token**: 7 days expiry, stored in httpOnly cookie
- Automatic token refresh when access token expires
- Token blacklist for logout (in-memory, use Redis in production)

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

## Testing the Application

1. **Register**: Go to http://localhost:5173/register and create an account
2. **Login**: Use your credentials at http://localhost:5173/login
3. **Dashboard**: After login, you'll be redirected to the protected dashboard
4. **Logout**: Click the logout button to end your session
5. **Password Reset**:
   - Go to http://localhost:5173/forgot-password
   - Enter your email
   - Check the server console for the reset token
   - Use the token URL to reset your password

## Environment Variables

### Server (.env)

```
DATABASE_URL="postgresql://user:password@localhost:5432/gambling_auth?schema=public"
JWT_ACCESS_SECRET="your-super-secret-access-key"
JWT_REFRESH_SECRET="your-super-secret-refresh-key"
PORT=3001
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

## Security Considerations

- Passwords hashed with bcrypt (12 rounds)
- JWT secrets from environment variables
- CORS configured for frontend origin only
- httpOnly cookies for refresh tokens
- Access tokens stored in memory (not localStorage)
- Input validation on all endpoints

## Production Considerations

- Use Redis for token blacklist
- Configure proper CORS origins
- Use HTTPS
- Set secure cookie flag in production
- Add rate limiting
- Use proper email service for password reset
- Generate strong JWT secrets
