# Crypto Payment Integration Guide

This platform uses [NOWPayments](https://nowpayments.io) for secure, non-custodial cryptocurrency processing.

## Integration Steps
1. **Sign up:** Create an account at NOWPayments.
2. **API Key:** Generate an API Key in the dashboard settings.
3. **Webhook Secret:** Set an IPN secret to verify webhook authenticity (optional but recommended for production).
4. **Environment Variables:**
   - `NOWPAYMENTS_API_KEY`: Your generated API key.
   - `NOWPAYMENTS_WEBHOOK_URL`: The public URL where your backend receives IPN requests (e.g., `https://api.yourstore.com/payments/webhook`).

## Supported Currencies
By default, the platform requests payment in BTC, but NOWPayments supports over 100+ cryptocurrencies including ETH, LTC, and USDT. You can modify the `pay_currency` field in `PaymentsService`.

## Confirmation Flow
1. User clicks "Pay Now".
2. Backend creates a NOWPayments invoice.
3. User is redirected to the NOWPayments checkout page.
4. NOWPayments sends a webhook once blockchain confirmation is detected.
5. Backend updates order status to `PAID`.
