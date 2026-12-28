# AttireX

A responsive full-stack menswear e-commerce application for a B.Tech CSE portfolio. This is a demonstration storefront, not an operating retailer: no real payments or shipments are made. Use fictional customer and shipping information.

## Core features

- Customer registration, sign-in and sign-out using HTTP-only authentication cookies.
- Database-backed product catalogue, product detail pages, search, filters and sorting.
- Shopping cart and coupon calculation.
- Cash-on-delivery demo checkout with server-side validation, transactional stock deduction, and idempotent order creation.
- Private customer order history.
- Responsive React interface.

## Technology

React, TypeScript, Vite, Zustand, Express, Node.js, PostgreSQL, Prisma, JWT.

## Local setup

Use Node 24 and PostgreSQL. Create a local PostgreSQL database.

1. Copy `backend/.env.example` to `backend/.env`. Set the database connection URL and two independent long random JWT secrets. For each secret use `node -p "require('crypto').randomBytes(64).toString('hex')"`.
2. Run `npm ci --prefix backend` and `npm ci --prefix frontend`.
3. Run `npm run db:generate --prefix backend`, `npm run db:deploy --prefix backend`, and `npm run db:seed --prefix backend`.
4. Start the API with `npm run dev --prefix backend` and the frontend with `npm run dev --prefix frontend`.
5. Browse http://localhost:5173. Vite proxies API requests to the local API.

## Verification

```sh
npm run typecheck --prefix backend
npm run build --prefix frontend
npm run lint --prefix frontend
```

A smoke test in `backend/scripts/smoke.mjs` verifies the complete API customer flow against an isolated database. Never run it against a live customer database. With a separate test API running on port 5500, run:

```sh
ALLOW_TEST_ORDERS=yes node backend/scripts/smoke.mjs
```

On Windows PowerShell, set environment variables using `$env:ALLOW_TEST_ORDERS = "yes"` first.

## Deploy

The included Render Blueprint creates one Node web service and one PostgreSQL database, both with free plans. The API serves the built React application under the same hostname, preventing cross-site cookie issues. Database migrations and idempotent seed data run on startup.

In the Render Dashboard, create a Blueprint from this repository and choose the branch containing `render.yaml`. Supply unique JWT secrets (64+ characters; see local setup), then confirm the free resources before deployment. Render provides `RENDER_EXTERNAL_URL`, which the API uses as the allowed client origin. Do not commit secrets. Free database instances are temporary; check the expiry and replace the database with a suitable persistent plan before relying on a long-lived resume link.

The health check is `/api/v1/health`.
