# Headless WooCommerce Store

A Next.js storefront that uses WordPress + WooCommerce as the backend via REST APIs.

## Features

| Feature | API |
|---------|-----|
| Product listing | WooCommerce REST API `wc/v3/products` |
| Product detail | WooCommerce REST API `wc/v3/products` |
| Add to cart | WooCommerce Store API `wc/store/v1/cart` |
| Checkout | Store API `wc/store/v1/checkout` (proxied via `/api/checkout`) |
| Login | JWT Authentication for WP REST API |
| Order history | WooCommerce REST API `wc/v3/orders` |

## Tech stack

- **Next.js 15** (App Router, TypeScript)
- **React 19**
- **Tailwind CSS 4**
- **WordPress** + **WooCommerce** (headless backend)

## WordPress setup

1. Install **WooCommerce** and publish products.
2. Create REST API keys: **WooCommerce → Settings → Advanced → REST API** (Read/Write).
3. Install **[JWT Authentication for WP REST API](https://wordpress.org/plugins/jwt-authentication-for-wp-rest-api/)** for customer login.
4. Add to `wp-config.php`:

```php
define('JWT_AUTH_SECRET_KEY', 'your-secret-key-here');
define('JWT_AUTH_CORS_ENABLE', true);
```

5. Enable CORS for your Next.js origin (e.g. `http://localhost:3000`). The JWT plugin docs describe `.htaccess` or server rules.
6. Ensure **Cash on delivery** (or your chosen gateway) is enabled under **WooCommerce → Settings → Payments** for Store API checkout.
7. Customer accounts: enable **WooCommerce → Settings → Accounts** so shoppers can register/log in.

## Environment

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `WORDPRESS_URL` | WordPress site URL (no trailing slash) |
| `WC_CONSUMER_KEY` | WooCommerce REST consumer key |
| `WC_CONSUMER_SECRET` | WooCommerce REST consumer secret |
| `JWT_AUTH_SECRET` | Same secret as `JWT_AUTH_SECRET_KEY` in wp-config |

## Run locally

```bash
cd storefront
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                 # Pages + API routes (BFF)
  components/          # UI components
  lib/
    wc-rest.ts         # Product & order REST client
    store-api.ts       # Cart & checkout Store API
    auth.ts            # JWT login
  types/               # WooCommerce TypeScript types
```

## API routes (Next.js BFF)

Cart and auth use HTTP-only cookies so WooCommerce `Cart-Token` and JWT never touch the browser’s JavaScript directly.

- `GET/POST` `/api/cart/*` — cart operations
- `POST` `/api/checkout` — place order
- `POST` `/api/auth/login` — sign in
- `GET` `/api/orders` — order history (requires login)

## Production notes

- Use HTTPS for both WordPress and Next.js.
- Restrict WooCommerce REST keys to the minimum required permissions.
- Configure real payment gateways in WooCommerce; update `payment_method` in checkout as needed.
- Consider rate limiting and caching (ISR is enabled on product pages with `revalidate: 60`).
