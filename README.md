# Authentication API

A secure and production-ready authentication API built with Node.js, Express, and JWT.

## Features

- **User Registration & Login**: Secure user authentication with email and password
- **JWT Authentication**: Token-based authentication with access and refresh tokens
- **Password Security**: Passwords hashed with bcryptjs
- **Profile Management**: Get, update user profile and change password
- **Account Deletion**: Users can delete their accounts
- **Input Validation**: Comprehensive request validation with express-validator
- **Security**: Helmet, CORS, and rate limiting middleware
- **In-Memory Database**: Simple in-memory database for development (easy to replace with a real database)

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```
PORT=3000
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

## Usage

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

## API Endpoints

### Public Endpoints

#### Register a New User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Refresh Access Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

#### Logout
```http
POST /api/auth/logout
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

### Protected Endpoints (Require Authentication)

All protected endpoints require the `Authorization` header:
```
Authorization: Bearer <access-token>
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <access-token>
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

#### Change Password
```http
PUT /api/auth/change-password
Authorization: Bearer <access-token>
Content-Type: application/json

{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123"
}
```

#### Delete Account
```http
DELETE /api/auth/account
Authorization: Bearer <access-token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "user": {
      "id": "user-id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "accessToken": "jwt-access-token",
    "refreshToken": "refresh-token"
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Must be a valid email address"
    }
  ]
}
```

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

## Security Features

- **Password Hashing**: Uses bcryptjs with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Helmet**: Adds various HTTP headers for security
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Prevents brute force attacks (100 requests per 15 minutes)
- **Input Validation**: Validates and sanitizes all user inputs

## Development

### Project Structure

```
src/
├── config/
│   ├── database.js      # In-memory database
│   └── env.js           # Environment configuration
├── controllers/
│   └── auth.js          # Authentication controllers
├── middleware/
│   ├── auth.js          # JWT authentication middleware
│   └── validate.js      # Validation middleware
├── routes/
│   └── auth.js          # Authentication routes
├── utils/
│   ├── password.js      # Password hashing utilities
│   └── token.js         # JWT token utilities
├── validators/
│   └── auth.js          # Request validators
├── app.js               # Express application
└── server.js            # Server entry point
```

## Testing

```bash
npm test
```

## Linting

```bash
npm run lint
```

## Formatting

```bash
npm run format
```

## Migration to a Real Database

The current implementation uses an in-memory database for simplicity. To integrate with a real database (MongoDB, PostgreSQL, MySQL, etc.):

1. Install the appropriate database driver
2. Replace the `src/config/database.js` file with your database connection
3. Update the methods in the database module to match your ORM/query builder
4. The rest of the application will work without changes

## License

MIT
