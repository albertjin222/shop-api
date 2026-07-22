# Shop API

A production-ready REST API for an e-commerce shop built with **Express**, **TypeScript**, **MongoDB**, **JWT**, and **Zod**.

**Author:** [Albert Jin](https://github.com/albertjin222) (albertjin222)

**Tags:** `express` · `typescript` · `mongodb` · `jwt` · `zod`

---

## Features

- User registration and login with JWT authentication
- Full product CRUD with pagination, search, and category filtering
- Order creation with stock validation and transactional inventory updates
- Request validation with Zod schemas
- Centralized error handling middleware
- TypeScript throughout with strict compiler options
- Seed script with sample product data

## Tech Stack

| Layer        | Technology              |
| ------------ | ------------------------- |
| Runtime      | Node.js 18+               |
| Framework    | Express 4                 |
| Language     | TypeScript 5              |
| Database     | MongoDB (Mongoose 8)      |
| Auth         | JWT (jsonwebtoken)        |
| Validation   | Zod                       |
| Dev runner   | tsx                       |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [MongoDB](https://www.mongodb.com/) running locally or a remote instance (Atlas, etc.)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the example env file and adjust values as needed:

```bash
cp .env.example .env
```

| Variable         | Description                          | Default                              |
| ---------------- | ------------------------------------ | ------------------------------------ |
| `PORT`           | HTTP port                            | `3000`                               |
| `NODE_ENV`       | Environment                          | `development`                        |
| `MONGODB_URI`    | MongoDB connection string            | `mongodb://127.0.0.1:27017/shop-api` |
| `JWT_SECRET`     | Secret for signing tokens (min 16)   | —                                    |
| `JWT_EXPIRES_IN` | Token expiry                         | `7d`                                 |

### 3. Seed the database

```bash
npm run seed
```

### 4. Start the development server

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

## Scripts

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start dev server with hot reload   |
| `npm run build` | Compile TypeScript to `dist/`      |
| `npm start`     | Run compiled production build      |
| `npm run seed`  | Populate database with sample data |
| `npm run lint`  | Type-check without emitting files  |

## API Reference

All authenticated routes require a Bearer token:

```
Authorization: Bearer <your-jwt-token>
```

### Health Check

```
GET /health
```

### Auth

| Method | Endpoint            | Auth | Description       |
| ------ | ------------------- | ---- | ----------------- |
| POST   | `/api/auth/register`| No   | Register a user   |
| POST   | `/api/auth/login`   | No   | Login and get JWT |
| GET    | `/api/auth/me`      | Yes  | Get current user  |

**Register / Login body:**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "Jane Doe"
}
```

### Products

| Method | Endpoint              | Auth | Description              |
| ------ | --------------------- | ---- | ------------------------ |
| GET    | `/api/products`       | No   | List products (paginated)|
| GET    | `/api/products/:id`   | No   | Get single product       |
| POST   | `/api/products`       | Yes  | Create product           |
| PATCH  | `/api/products/:id`   | Yes  | Update product           |
| DELETE | `/api/products/:id`   | Yes  | Delete product           |

**Query params for list:** `page`, `limit`, `category`, `search`, `isActive`

**Create product body:**

```json
{
  "name": "Widget",
  "description": "A useful widget",
  "price": 19.99,
  "stock": 100,
  "category": "Gadgets"
}
```

### Orders

| Method | Endpoint       | Auth | Description              |
| ------ | -------------- | ---- | ------------------------ |
| POST   | `/api/orders`  | Yes  | Create order             |
| GET    | `/api/orders`  | Yes  | List user's orders       |

**Create order body:**

```json
{
  "items": [
    { "productId": "665a1b2c3d4e5f6789012345", "quantity": 2 }
  ]
}
```

## Project Structure

```
shop-api/
├── src/
│   ├── config/          # Environment configuration
│   ├── controllers/     # Route handlers
│   ├── db/              # Database connection
│   ├── middleware/      # Auth, validation, error handling
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── schemas/         # Zod validation schemas
│   ├── scripts/         # Seed and utility scripts
│   ├── utils/           # Shared utilities
│   ├── app.ts           # Express app setup
│   └── index.ts         # Entry point
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## Error Responses

All errors follow a consistent JSON shape:

```json
{
  "success": false,
  "message": "Human-readable error message",
  "errors": {}
}
```

In development mode, a `stack` trace is included for debugging.

## License

[MIT](LICENSE) © Albert Jin
