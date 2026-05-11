# API Documentation

## Authentication
- `POST /auth/register` - Create a new account
- `POST /auth/login` - Authenticate and get JWT token

## Products
- `GET /products` - List all products
- `GET /products/:id` - Get product details
- `POST /products` - Create a product (Admin only)
- `PATCH /products/:id` - Update a product (Admin only)
- `DELETE /products/:id` - Delete a product (Admin only)

## Categories
- `GET /categories` - List all categories
- `POST /categories` - Create a category (Admin only)

## Orders
- `GET /orders` - List user orders (Admin sees all)
- `GET /orders/:id` - Get order details
- `POST /orders` - Create a new order

## Payments
- `POST /payments/create/:orderId` - Create a NOWPayments invoice
- `POST /payments/webhook` - NOWPayments IPN callback
- `GET /payments/status/:orderId` - Check payment status
