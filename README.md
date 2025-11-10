# 💰 Personal Finance Wallet App

A full-stack cross-platform mobile application for managing personal finances, tracking income and expenses, and monitoring real-time balance across iOS and Android devices.

## 📱 Features

- **🔐 Secure Authentication**: Email verification using Clerk authentication
- **💳 Transaction Management**: Add, view, and delete income/expense transactions
- **💵 Real-time Balance**: Automatic balance calculations with every transaction
- **🔄 Pull-to-Refresh**: Custom-built refresh functionality for updated data
- **📊 Transaction History**: View all past transactions with timestamps
- **🎨 Intuitive UI**: Clean, modern interface optimized for mobile
- **🚪 User Sessions**: Secure logout with session management
- **⚡ Optimistic Updates**: Instant UI feedback for better user experience

## 🛠️ Tech Stack

### Frontend (Mobile)
- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build tooling
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Screen navigation and routing
- **Clerk** - Authentication and user management

### Backend (API)
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database (Neon serverless)
- **Redis** - Rate limiting and caching
- **Clerk** - Backend authentication verification

## 📋 Prerequisites

Before running this project, ensure you have:

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Studio (for emulator)
- Accounts for: Clerk, Neon (PostgreSQL), Redis

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/wallet-app-expo.git
cd wallet-app-expo
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5001
NODE_ENV=development
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
DATABASE_URL=your_neon_postgres_connection_url
REDIS_URL=your_redis_connection_url
```

Start the backend server:

```bash
npm run dev
```

Server will run on `http://localhost:5001`

### 3. Mobile App Setup

```bash
cd mobile
npm install
```

Create a `.env` file in the `mobile` directory:

```env
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
EXPO_PUBLIC_API_URL=http://localhost:5001
```

Start the Expo development server:

```bash
npx expo start
```

### 4. Run the App

- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on physical device

## 📐 Project Structure

```
wallet-app-expo/
├── backend/
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── middleware/      # Authentication, rate limiting
│   │   ├── db/              # Database connection and queries
│   │   └── server.js        # Express app entry point
│   ├── .env                 # Backend environment variables
│   └── package.json
│
├── mobile/
│   ├── app/
│   │   ├── (auth)/          # Authentication screens
│   │   ├── (tabs)/          # Main app screens
│   │   └── _layout.tsx      # Root layout with navigation
│   ├── components/          # Reusable UI components
│   ├── .env                 # Mobile environment variables
│   └── package.json
│
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/verify` - Verify Clerk authentication token

### Transactions
- `GET /api/transactions` - Get all user transactions
- `POST /api/transactions` - Create new transaction
- `DELETE /api/transactions/:id` - Delete a transaction

### User
- `GET /api/user/balance` - Get current balance

## 🎨 Screenshots

| Home Screen | Add Transaction | Transaction History |
|-------------|----------------|---------------------|
| [Screenshot] | [Screenshot] | [Screenshot] |

## 🧪 Testing

Run backend tests:
```bash
cd backend
npm test
```

Run mobile tests:
```bash
cd mobile
npm test
```

## 🚢 Deployment

### Backend Deployment
The backend can be deployed to services like:
- Railway
- Render
- Heroku
- AWS EC2

### Mobile App Deployment
Build production apps:

```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Shriya Sharma**
- Portfolio: [your-portfolio.com](#)
- LinkedIn: [linkedin.com/in/shriyasharma](#)
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- [Clerk](https://clerk.dev/) for authentication
- [Neon](https://neon.tech/) for serverless PostgreSQL
- [Expo](https://expo.dev/) for mobile development tools
- Original tutorial by [Burak Orkmez](https://github.com/burakorkmez)

## 📧 Contact

For questions or feedback, reach out at: shriyasharma@example.com

---

⭐ If you found this project helpful, please give it a star!
