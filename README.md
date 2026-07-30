# FixItNow Backend

[![CI](https://github.com/raskirayhan/ass5/actions/workflows/ci.yml/badge.svg)](https://github.com/raskirayhan/ass5/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933.svg)](https://nodejs.org/)

FixItNow is a TypeScript and Express REST API for a home-services marketplace. Customers can discover services, request bookings, pay for accepted bookings, and review completed work. Technicians manage profiles, services, availability, and booking status; administrators have platform-management endpoints.

This repository contains the backend only. No hosted API is listed here because the deployment URLs currently recorded in the repository have not been verified.

## Features

- JWT authentication for customer and technician accounts
- Role-based access for customers, technicians, and administrators
- Service categories, service listings, technician profiles, and availability
- Booking lifecycle with requested, accepted, declined, paid, in-progress, completed, and cancelled states
- Stripe and SSLCommerz payment integration points, including a Stripe webhook handler
- Reviews for completed bookings
- Admin metrics, user status management, and moderation endpoints
- Pagination, search, filtering, sorting, Zod validation, rate limiting, Helmet, and centralized errors
- Swagger/OpenAPI output and a Postman collection

## Tech Stack

| Tool | Role |
| --- | --- |
| Node.js and Express 5 | HTTP server and REST routing |
| TypeScript | Static typing and compilation |
| PostgreSQL and Prisma | Relational persistence and ORM |
| JWT and bcryptjs | Authentication and password hashing |
| Zod | Request validation |
| Stripe and SSLCommerz | Payment providers |
| Helmet, CORS, and express-rate-limit | HTTP and request protections |
| Swagger UI and swagger-jsdoc | API documentation |

## Requirements

- Node.js 18 or newer
- PostgreSQL 12 or newer
- npm

## Setup

```bash
git clone https://github.com/raskirayhan/ass5.git
cd ass5
npm install
cp .env.example .env
```

On Windows PowerShell, the copy step is:

```powershell
Copy-Item .env.example .env
```

Set a private value for every secret and payment credential in `.env`. Do not commit `.env`, real gateway keys, or production database URLs.

### Environment

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP port; defaults to `3000` |
| `NODE_ENV` | Runtime mode; defaults to `development` |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | JWT lifetime; defaults to `7d` |
| `STRIPE_SECRET_KEY` | Stripe server key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `SSLCOMMERZ_STORE_ID` | SSLCommerz store identifier |
| `SSLCOMMERZ_STORE_PASSWORD` | SSLCommerz store password |
| `SSLCOMMERZ_IS_LIVE` | Set to `true` only for a live gateway |
| `CLIENT_URL` | Allowed frontend origin |

### Database

Generate the Prisma client and apply the development migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

The seed script inserts local demo records. Run it only against a disposable development database:

```bash
npm run prisma:seed
```

The seed source creates local demo records using the private `SEED_PASSWORD` value. Never reuse seeded accounts or secrets in a shared environment.

## Usage

Start the development server with reloads:

```bash
npm run dev
```

The local server exposes:

- `GET http://localhost:3000/` - API welcome response
- `GET http://localhost:3000/health` - health response
- `http://localhost:3000/api-docs` - Swagger UI
- `GET http://localhost:3000/api-docs.json` - generated OpenAPI JSON

Build and run the compiled server:

```bash
npm run build
npm start
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the TypeScript server with `ts-node-dev` |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Run `dist/server.js` |
| `npm run lint` | Type-check without emitting files |
| `npm run prisma:generate` | Generate the Prisma client |
| `npm run prisma:migrate` | Run `prisma migrate dev` |
| `npm run prisma:studio` | Open Prisma Studio |
| `npm run prisma:seed` | Seed a development database |

## API Areas

All application routes are mounted below `/api` and protected routes use a Bearer JWT.

| Area | Examples |
| --- | --- |
| Authentication | `/auth/register`, `/auth/login`, `/auth/me` |
| Catalog | `/categories`, `/services` |
| Technicians | `/technicians`, `/technician/profile`, `/technician/availability` |
| Bookings | `/bookings`, `/bookings/:id/cancel` |
| Payments | `/payments/create`, `/payments/confirm`, `/payments` |
| Reviews | `/reviews`, `/reviews/technician/:techId` |
| Administration | `/admin/dashboard`, `/admin/users`, `/admin/bookings` |

For request and response details, use the local Swagger UI, the route annotations under `src/modules/`, `docs/api-overview.md`, or `postman/fixitnow.postman_collection.json`.

## Folder Structure

```text
asss5/
├── prisma/                  # Schema, migrations, and development seed
├── src/
│   ├── config/              # Environment-backed configuration
│   ├── middlewares/         # Auth, validation, logging, and errors
│   ├── modules/             # Auth, catalog, technician, booking, payment, review, admin
│   ├── prisma/              # Prisma client setup
│   ├── utils/               # API errors, responses, and async helpers
│   ├── app.ts               # Express application
│   ├── routes.ts            # API route composition
│   └── swagger.ts           # OpenAPI definition
├── docs/                    # API notes
├── postman/                 # Postman collection
├── .env.example             # Environment variable template
├── package.json
└── tsconfig.json
```

## Deployment

No live deployment is claimed by this README. The repository contains two different Render URLs in existing documentation, and the `fixitnow-api.onrender.com` health URL returned `503` when checked on 2026-07-31. Confirm the intended service and health status before deploying or sharing a public API URL.

## Roadmap

- Add automated unit and integration tests for authorization, booking transitions, and payments.
- Reconcile and document one verified deployment URL and its environment requirements.
- Add an API versioning strategy and a frontend integration guide.

## Known Issues

- No test script is defined in `package.json`; CI currently checks only the existing type-check and build commands.
- Payment flows require valid provider configuration and should be exercised with provider test modes.
- The Stripe webhook handler and raw-body middleware exist, but the exported webhook router is not currently mounted in `src/routes.ts`.
- The runtime uses a development-only JWT secret when `NODE_ENV` is not `production`; production startup now fails unless `JWT_SECRET` is explicitly configured.
- `package.json` retains its original `ISC` license metadata while this repository now includes an MIT license file; this metadata should be reconciled in a future package-only change.
- The seed script contains local demo identities and data; passwords now come from `SEED_PASSWORD` and should still be used only with a disposable database.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Keep secrets out of commits, explain database changes, and run `npm run lint` and `npm run build` locally when the change affects the application.

## License

Distributed under the MIT License. See [LICENSE](LICENSE).

## Author

Maintained by [raskirayhan](https://github.com/raskirayhan).
