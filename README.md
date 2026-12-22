# AttireX — Full-Stack E-Commerce Platform

AttireX is a modern men's fashion e-commerce portfolio project built with React, TypeScript, Node.js, Express and PostgreSQL.

## Demo

**[Watch the 36-second desktop demo (1080p MP4)](./docs/demo/attirex-demo.mp4)** · **[Open the live application](https://attirex-demo.onrender.com/)**

[![AttireX demo: storefront, filters, product options, wishlist, cart and checkout sign-in](./docs/demo/attirex-preview.webp)](./docs/demo/attirex-demo.mp4)

The video is a continuous recording of the deployed website, showing real mouse movement, scrolling, search and filters, product options, the wishlist, cart, and checkout sign-in. The smooth animated preview plays directly in this README; click it to watch the full-resolution MP4. Both files are hosted in this repository, so neither requires the Render application to start.

> The live application uses a Render free instance and may take a moment to wake up after inactivity. AttireX is a student portfolio demonstration: no real purchases, payments or deliveries take place.

## Features

- Responsive menswear storefront and curated collections
- Product catalogue with search, category, price, size, colour and availability filters
- Product details with image gallery, colour and size selection
- Shopping bag with quantity controls, coupons and order totals
- Wishlist and account sign-in / registration screens
- Checkout sign-in gate and demo shopping flow
- Express REST API, JWT authentication, and PostgreSQL persistence through Prisma

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| State & data fetching | Zustand, TanStack React Query |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL, Prisma ORM |
| Authentication & validation | JWT, bcrypt, Zod |
| Deployment | Render |

## Project structure

```text
AttireX/
├── frontend/       React application
├── backend/        Express API and Prisma schema
└── docs/demo/      Recorded demo and animated preview
```

## Run locally

Requirements: Node.js, npm and a PostgreSQL database.

1. Clone the repository.
2. In `backend/`, copy `.env.example` to `.env`, configure the PostgreSQL connection and replace both JWT secret placeholders with strong, distinct secrets.
3. Install backend dependencies, generate the Prisma client, apply migrations and start the API:

   ```bash
   cd backend
   npm ci
   npm run db:generate
   npm run db:migrate
   npm run dev
   ```

4. In a separate terminal, copy `frontend/.env.example` to `frontend/.env`, configure the API URL if needed and run:

   ```bash
   cd frontend
   npm ci
   npm run dev
   ```

The default local frontend URL is `http://localhost:5173` and API base URL is `http://localhost:5000/api/v1`.

## Author

Ojash Verma · [GitHub](https://github.com/ojash1512)
