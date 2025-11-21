# Rails + React Native Take-Home Assessment

A skeleton shopping cart application built with Ruby on Rails API backend and React Native mobile frontend. This application serves as a base for take-home assessments, demonstrating authentication, product management, shopping cart functionality, and order processing.

## Tech Stack

- **Backend**: Ruby on Rails 7+ (API mode)
- **Frontend**: React Native CLI with TypeScript
- **Database**: SQLite (development)
- **Authentication**: JWT tokens
- **State Management**: React Context API

## Prerequisites

Before you begin, ensure you have the following installed:

- **Ruby** (3.2.2 or compatible)
- **Node.js** (20+)
- **Bundler** (`gem install bundler`)
- **Xcode** (for iOS development on macOS)
- **Android Studio** (for Android development)
- **CocoaPods** (for iOS dependencies)

## Quick Start

### 1. Backend Setup

```bash
cd backend
bundle install
rails db:migrate
rails db:seed
rails server -b 0.0.0.0
```

**Important**: Use `-b 0.0.0.0` to allow connections from mobile devices and emulators on your network.

The backend will run on `http://0.0.0.0:3000` (accessible from your local IP address)

### 2. Mobile Setup

```bash
cd mobile
npm install

# For iOS
cd ios
bundle install
bundle exec pod install
cd ..
npx react-native run-ios

# For Android
npx react-native run-android
```

**Note**: For physical devices, update the API URL in `mobile/.env` to use your computer's local IP address instead of `localhost`.

## Project Structure

```
.
├── backend/          # Rails API backend
│   ├── app/
│   │   ├── controllers/api/  # API controllers
│   │   ├── models/           # Data models
│   │   └── lib/              # JWT helper
│   ├── config/
│   │   └── routes.rb         # API routes
│   └── db/
│       └── seeds.rb          # Sample data
│
└── mobile/           # React Native app
    ├── src/
    │   ├── screens/          # App screens
    │   ├── components/       # Reusable components
    │   ├── services/         # API and auth services
    │   ├── context/          # React contexts
    │   └── types/             # TypeScript types
    └── App.tsx               # Main app component
```

## Features

### Backend API Endpoints

- **Authentication**
  - `POST /api/auth/login` - User login
  - `POST /api/auth/signup` - User registration

- **Products**
  - `GET /api/products` - List all products
  - `GET /api/products/:id` - Get product details

- **Cart** (requires authentication)
  - `GET /api/cart` - Get user's cart
  - `POST /api/cart/items` - Add item to cart
  - `PATCH /api/cart/items/:id` - Update cart item quantity
  - `DELETE /api/cart/items/:id` - Remove item from cart

- **Orders** (requires authentication)
  - `GET /api/orders` - List user's orders
  - `POST /api/orders` - Create order from cart

### Mobile App Screens

- **Login/Signup** - User authentication
- **Product List** - Browse all available products
- **Product Detail** - View product details and add to cart
- **Shopping Cart** - Manage cart items and checkout
- **Order History** - View past orders

## Test Credentials

The database is seeded with test users:

- **Email**: `test@example.com`
- **Password**: `password123`

- **Email**: `demo@example.com`
- **Password**: `password123`

## Sample Data

The database includes:
- 15 pre-filled products with realistic data
- 2 test users
- Sample cart items and orders for testing

## Development Notes

### Backend

- JWT tokens expire after 24 hours
- CORS is enabled for all origins (configure for production)
- SQLite database is used for easy development setup

### Mobile

- API URL is configured via `react-native-config` (see `.env.example`)
- For physical devices, use your computer's local IP instead of `localhost`
- Authentication tokens are stored in AsyncStorage

## Troubleshooting

### Backend Issues

- **Port already in use**: Change the port in `config/puma.rb` or stop the existing server
- **Migration errors**: Run `rails db:reset` to reset the database
- **CORS errors**: Ensure `rack-cors` is properly configured in `config/initializers/cors.rb`

### Mobile Issues

- **iOS build fails**: Run `cd ios && pod install` and clean build folder in Xcode
- **Android build fails**: Clean gradle cache with `cd android && ./gradlew clean`
- **Network errors**: Ensure backend is running and API URL is correct in `.env`
- **Metro bundler issues**: Run `npx react-native start --reset-cache`

## Next Steps for Candidates

This skeleton app provides a foundation for assessment tasks. Candidates can:

1. Add new features (e.g., product search, filters, user profiles)
2. Improve error handling and user feedback
3. Add unit and integration tests
4. Implement additional API endpoints
5. Enhance UI/UX with animations and better styling
6. Add offline support or caching
7. Implement push notifications

## License

This is a sample application for assessment purposes.

