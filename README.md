# Libris

**Full-Stack Personal Library, Interactive Bookshelf & Reading Analytics Platform**

[![Live Interactive Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-8B5A2B?logo=githubpages&logoColor=white)](https://aeldarian1.github.io/libris/)
[![CI/CD Pipeline](https://github.com/aeldarian1/libris/actions/workflows/ci.yml/badge.svg)](https://github.com/aeldarian1/libris/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-PostgreSQL-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-047857)](LICENSE)

**Libris** is a full-stack personal library manager and reading analytics platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Prisma ORM (PostgreSQL)**, **Clerk authentication**, **TanStack Query**, and an interactive **Three.js 3D bookshelf**—accompanied by a zero-install interactive **[GitHub Pages Live Demo](https://aeldarian1.github.io/libris/)**.

---

## Core Features

- **Bookshelf & Cover Grid Views:** Switch between interactive book spine shelves, cover grids, series ordering, custom collections, and a Three.js 3D bookshelf (`@react-three/fiber` & `@react-three/drei`).
- **Book Discovery & Metadata Enrichment:** Search Google Books and Open Library APIs, extract cover color palettes through a domain-allowlisted image proxy (`/api/proxy-image`), and normalize heterogeneous API genres into a clean taxonomy (`lib/genre-mapper.ts`).
- **Goodreads & Generic CSV Import / Export:** Automatic CSV header detection (`lib/csv-format-detector.ts`), strict **ISBN-10 / ISBN-13 checksum validation** (`lib/validation.ts`), duplicate detection, and import history tracking.
- **Reading Analytics, Goals & Streaks:** Log reading sessions, monitor reading speed, track annual book/page goals, daily streaks, and interactive Recharts visualizations.
- **Quotes & Margin Notes:** Capture book-linked quotes with page numbers, personal notes, and favorites filtering.
- **Production Security & Performance:** Per-user tenant isolation via Clerk auth + composite PostgreSQL indexes (`@@index([userId, ...])`), strict Zod v4 schema validation, DOMPurify sanitization, and API rate limiting.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5.7, Tailwind CSS v4, Framer Motion, Lucide Icons |
| **3D & Visualization** | Three.js (`@react-three/fiber`, `@react-three/drei`), Recharts |
| **State & Data Fetching** | TanStack Query v5, Fuse.js (fuzzy search), PapaParse |
| **Backend & Database** | Next.js Route Handlers (25 REST endpoints), Prisma 6, PostgreSQL, Zod v4 |
| **Authentication & Security** | Clerk (`@clerk/nextjs`), `isomorphic-dompurify`, domain-allowlisted cover proxy |
| **Quality & Deployment** | Jest + Testing Library, TypeScript strict checking, GitHub Actions CI (Node 22 LTS), Docker, GitHub Pages Demo |

---

## Quick Start

### Prerequisites
- **Node.js 22+** and **npm**
- **PostgreSQL** database (local, Docker, or hosted such as Neon/Supabase)
- **Clerk** keys (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` & `CLERK_SECRET_KEY`)

### Local Setup

```bash
# 1. Clone and install dependencies
git clone https://github.com/aeldarian1/libris.git
cd libris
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
libris/
├── app/                   # Next.js App Router pages (/, /goals, /series, /statistics, /settings) & 25 API routes
├── components/            # Modular UI components (3D bookshelf, modals, analytics, collections, search)
├── contexts/              # React contexts (theme, toast, library state)
├── lib/                   # Domain utilities (Prisma client, Zod schemas, ISBN validation, genre mapper, CSV parser)
├── prisma/                # PostgreSQL schema with composite user-scoped indexes
├── __tests__/             # Jest unit test suite
├── docs/                  # Interactive GitHub Pages Live Demo (index.html) + engineering guides
├── .github/workflows/     # GitHub Actions CI (Node 22 LTS: type-check, Jest, Next.js build)
└── Dockerfile             # Production container build
```

---

## Documentation

Engineering guides in [`docs/`](docs/):
- [Architecture Overview](docs/ARCHITECTURE.md) · [REST API Reference](docs/API.md) · [Development](docs/DEVELOPMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Testing](docs/TESTING.md) · [Performance](docs/PERFORMANCE.md) · [Accessibility](docs/ACCESSIBILITY.md)

---

## License

MIT — see [LICENSE](LICENSE).
