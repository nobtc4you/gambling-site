# Casino Royale - Gambling Site

A full-stack gambling platform with user authentication, wallet system, and slot machine game.

## Tech Stack

- **Frontend**: React + Vite + React Router
- **Backend**: Node.js + Express + MongoDB + Mongoose
- **Authentication**: JWT (Access + Refresh tokens)

## Project Structure

```
gambling-site/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── api/       # API clients
│   │   ├── components/# UI components
│   │   ├── context/   # React contexts (Auth, Wallet)
│   │   ├── hooks/     # Custom hooks
│   │   └── pages/     # Page components
│   └── .env           # Frontend environment variables
│
├── backend/           # Express backend
│   ├── src/
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/   # Auth middleware
│   │   ├── models/       # Mongoose models
│   │   ├── routes/       # API routes
│   │   └── services/     # Business logic
│   └── .env              # Backend environment variables
│
└── README.md
```

## Quick Start

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)

### 1. Start MongoDB

```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or use MongoDB Atlas (update MONGODB_URI in backend/.env)
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env  # Already done
npm run dev
```

Backend runs at: **http://localhost:5000**

### 3. Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env  # Already done
npm run dev
```

Frontend runs at: **http://localhost:5173**

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| POST | `/api/auth/refresh` | Refresh access token |
| GET | `/api/auth/me` | Get current user |

### Wallet
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/wallet/balance` | Get balance |
| POST | `/api/wallet/deposit` | Deposit funds |
| POST | `/api/wallet/withdraw` | Withdraw funds |
| POST | `/api/wallet/bet` | Place a bet |
| POST | `/api/wallet/win` | Record a win |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/transactions` | Get transaction history |

### Admin (requires admin role)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Platform statistics |
| GET | `/api/admin/users` | List all users |
| GET | `/api/admin/transactions` | All transactions |
| POST | `/api/admin/users/:id/balance` | Set user balance |
| POST | `/api/admin/users/:id/make-admin` | Promote to admin |
| POST | `/api/admin/withdraw` | Withdraw house funds |

## Features

### User Features
- User registration & login
- JWT-based authentication with refresh tokens
- **$100 welcome bonus** for new users
- Wallet with deposit/withdraw
- Transaction history
- Slot machine game

### Slot Machine
- 3x3 grid
- 5 symbols with different multipliers
- Wins on rows, columns, and diagonals
- Bet amounts: $1, $5, $10, $25, $50

| Symbol | Multiplier |
|--------|------------|
| 🍒 Cherry | 2x |
| 🍋 Lemon | 3x |
| 🍊 Orange | 4x |
| 💎 Diamond | 5x |
| 7️⃣ Seven | 10x |

### Admin Features
- Dashboard with statistics
- User management
- Transaction monitoring
- Balance adjustment
- House fund withdrawal

## Creating an Admin User

### Option 1: MongoDB Shell

```javascript
// Connect to MongoDB
mongosh mongodb://localhost:27017/gambling-payments

// Update user to admin
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

### Option 2: API Call (if you have an existing admin)

```bash
curl -X POST http://localhost:5000/api/admin/users/{userId}/make-admin \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

## Environment Variables

### Backend (.env)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gambling-payments
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## House Profit Calculation

```
House Profit = Total Bets - Total Payouts
```

The house automatically profits when:
- Players lose bets (100% of bet goes to house)
- Players win less than they bet over time (due to game math)

To withdraw house profits:
1. Login as admin
2. Go to Admin Dashboard
3. Click "Withdraw House Funds"
4. Enter amount to withdraw

## Security Notes

- JWT tokens expire after 15 minutes (configurable)
- Refresh tokens expire after 7 days
- Passwords are hashed with bcrypt (10 rounds)
- Admin routes require admin role verification
- CORS configured for frontend origin only

## License

MIT
