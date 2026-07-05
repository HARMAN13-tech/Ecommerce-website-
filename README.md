# E-Commerce Web Application

A full-stack e-commerce platform built with **React**, **Node.js**, **Express.js**, and **MySQL**.

## Features
- Product catalog with categories
- Shopping cart (add / update / remove items)
- JWT-based user authentication (register / login)
- Role-based access — separate customer and admin views
- Admin dashboard to add/manage products
- Order placement and order history
- RESTful API design

## Tech Stack
| Layer      | Technology                  |
|------------|------------------------------|
| Frontend   | React, React Router, Axios   |
| Backend    | Node.js, Express.js          |
| Database   | MySQL                        |
| Auth       | JWT, bcrypt                  |

## Project Structure
```
ecommerce-app/
├── backend/
│   ├── config/db.js          # MySQL connection pool
│   ├── controllers/          # Route logic (auth, products, cart, orders)
│   ├── middleware/auth.js    # JWT verification + role check
│   ├── routes/               # Express route definitions
│   ├── schema.sql            # Database schema + seed data
│   ├── server.js             # App entry point
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/       # Navbar, ProductCard, etc.
    │   ├── pages/            # Home, ProductDetail, Cart, Login, Admin, Orders
    │   ├── context/AuthContext.jsx
    │   ├── api.js             # Axios instance
    │   └── App.jsx
    └── package.json
```

## Getting Started

### 1. Database
```bash
mysql -u root -p < backend/schema.sql
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in your DB credentials + JWT secret
npm run dev
```
Runs on `http://localhost:5000`.

### 3. Frontend
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000`.

## API Overview
| Method | Endpoint              | Description                  | Auth        |
|--------|------------------------|-------------------------------|-------------|
| POST   | /api/auth/register     | Register new user             | Public      |
| POST   | /api/auth/login        | Login, returns JWT            | Public      |
| GET    | /api/products          | List all products             | Public      |
| GET    | /api/products/:id      | Get single product            | Public      |
| POST   | /api/products          | Create product                | Admin       |
| PUT    | /api/products/:id      | Update product                | Admin       |
| DELETE | /api/products/:id      | Delete product                | Admin       |
| GET    | /api/cart              | Get current user's cart       | User        |
| POST   | /api/cart              | Add item to cart              | User        |
| DELETE | /api/cart/:productId   | Remove item from cart         | User        |
| POST   | /api/orders            | Place an order from cart      | User        |
| GET    | /api/orders            | Get current user's orders     | User        |

## Notes
This project is a portfolio/learning build. Before deploying to production, add input validation, rate limiting, HTTPS, and environment-specific secrets management.
