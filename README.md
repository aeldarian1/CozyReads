# CozyReads

**Full-Stack Personal Library & Reading Analytics Platform (Next.js 16 · React 19 · TypeScript · Prisma · PostgreSQL · Three.js)**

[![Live App](https://img.shields.io/badge/Live%20App-Vercel-000000?logo=vercel&logoColor=white)](https://cozy-reads-two.vercel.app)
[![CI/CD Pipeline](https://github.com/aeldarian1/CozyReads/actions/workflows/ci.yml/badge.svg)](https://github.com/aeldarian1/CozyReads/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-047857)](LICENSE)

**CozyReads** is a full-stack personal library manager and reading tracker built with the **Next.js App Router**, **Prisma ORM (PostgreSQL)**, **Clerk authentication**, **TanStack Query**, and an interactive **Three.js 3D bookshelf**.

---

## Core Features

- **Library & Bookshelf Views:** Switch between responsive cover grids, custom collections, series ordering, and an interactive **3D bookshelf** powered by `@react-three/fiber` & `@react-three/drei`.
- **Smart Book Discovery & Metadata Enrichment:** Search via Google Books and Open Library APIs, extract cover color palettes through a domain-allowlisted image proxy (`/api/proxy-image`), and bulk-enrich or normalize noisy API genres into a clean taxonomy.
- **Goodreads & Generic CSV Import / Export:** Automatic CSV header format detection (`lib/csv-format-detector.ts`), ISBN-10/ISBN-13 checksum validation (`lib/validation.ts`), duplicate detection, and import history logging.
- **Reading Analytics, Goals & Streaks:** Track reading sessions, reading speed, annual book/page goals, daily streaks, and interactive Recharts visualizations.
- **Quotes & Notes:** Save book-linked quotes with page numbers, personal notes, and favorites filtering.
- **Production Security & Performance:** Per-user tenant isolation via Clerk auth + indexed PostgreSQL queries (`@@index([userId, ...])`), Zod input validation, DOMPurify sanitization, and rate limiting.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5.7, Tailwind CSS v4, Framer Motion, Lucide Icons |
| **3D & Visualization** | Three.js (`@react-three/fiber`, `@react-three/drei`), Recharts |
| **State & Data Fetching** | TanStack Query v5, Fuse.js (client-side fuzzy search), PapaParse |
| **Backend & Database** | Next.js Route Handlers (25 REST endpoints), Prisma 6, PostgreSQL, Zod v4 |
| **Authentication & Security** | Clerk (`@clerk/nextjs`), `isomorphic-dompurify`, domain-allowlisted cover proxy |
| **Quality & Deployment** | Jest + Testing Library, TypeScript strict checking, GitHub Actions CI (Node 20 & 22), Docker, Vercel |

---

## Quick Start

### Prerequisites
- **Node.js 20+** and **npm**
- **PostgreSQL** database (local, Docker, or hosted such as Neon/Supabase)
- **Clerk** account keys (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` & `CLERK_SECRET_KEY`)

### Local Setup

```bash
# 1. Clone and install dependencies
git clone https://github.com/aeldarian1/CozyReads.git
cd CozyReads
npm ci

# 2. Configure environment variables
cp .env.example .env
# Fill in DATABASE_URL, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY, and CLERK_SECRET_KEY

# 3. Sync Prisma schema and start development server
npx prisma db push
npm run dev
```

Open `http://localhost:3000`.

### Docker

```bash
docker compose up --build
```

---

## Testing & Verification

```bash
# TypeScript static analysis
npm run type-check

# Run Jest unit tests (ISBN checksums, Zod schemas, genre normalization, CSV detection)
npm test

# Full production build (Prisma generate + Next.js Turbopack)
npm run build
```

---

## Repository Structure

```text
CozyReads/
├── app/                   # Next.js App Router pages (/, /goals, /series, /statistics, /settings) & 25 API routes
├── components/            # Modular UI components (3D bookshelf, modals, analytics, collections, search)
├── contexts/              # React contexts (theme, toast, library state)
├── lib/                   # Domain utilities (Prisma client, Zod schemas, ISBN validation, genre mapper, CSV parser)
├── prisma/                # PostgreSQL schema with composite user-scoped indexes
├── __tests__/             # Jest unit test suite
├── docs/                  # Engineering guides (architecture, API, deployment, performance, accessibility)
├── .github/workflows/     # GitHub Actions CI (Node 20 & 22: type-check, Jest, Next.js build)
└── Dockerfile             # Production container build
```

---

## Documentation

Detailed technical guides live in [`docs/`](docs/):
- [Architecture Overview](docs/ARCHITECTURE.md)
- [REST API Reference](docs/API.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Testing Guide](docs/TESTING.md)
- [Performance Notes](docs/PERFORMANCE.md)
- [Accessibility Guide](docs/ACCESSIBILITY.md)

---

## License

MIT — see [LICENSE](LICENSE).
