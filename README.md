# Crypto Ecommerce Platform

A full-stack, production-ready ecommerce platform with crypto payment support and Telegram bot integration.

## Features
- **Storefront:** Responsive Next.js UI with product listings, cart, and checkout.
- **Crypto Payments:** Integrated with NOWPayments for BTC, ETH, LTC, and USDT.
- **Telegram Bot:** Order notifications and status updates via Telegram.
- **Admin Dashboard:** Unified panel to manage products, view orders, and analytics.
- **Security:** JWT Auth, Helmet, CORS, Input Validation, and Role-based access.

## Tech Stack
- **Backend:** NestJS, Prisma, PostgreSQL, Redis.
- **Frontend:** Next.js, Tailwind CSS, Lucide Icons, Zustand.
- **Infrastructure:** Docker, Docker Compose.

## Getting Started

### Prerequisites
- Docker and Docker Compose
- Node.js (v20+)

### Setup
1. Clone the repository.
2. Create `.env` files in `backend/` and `frontend/` based on the configuration in `docker-compose.yml`.
3. Run the following command:
   ```bash
   docker compose up --build
   ```
4. Run migrations:
   ```bash
   cd backend
   npx prisma migrate dev
   ```

## Documentation
- [API Documentation](API_DOCUMENTATION.md)
- [Telegram Bot Guide](TELEGRAM_BOT_GUIDE.md)
- [Crypto Payment Integration](CRYPTO_PAYMENT_GUIDE.md)
