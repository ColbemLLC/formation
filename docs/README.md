<div align="center">

  <img src="https://raw.githubusercontent.com/ColbemLLC/.github/main/profile/banner-dark.png" alt="Colbe" width="100%" />

### Website & Docs

The main website and documentation for [colbe.cc](https://colbe.cc)

[![Website](https://img.shields.io/badge/colbe.cc-000?style=flat)](https://colbe.cc)
[![GitHub](https://img.shields.io/badge/ColbemLLC-24292e?style=flat&logo=github)](https://github.com/ColbemLLC)

***

## Quick Start

```bash
# install
pnpm install

# develop
pnpm dev
```

Open **[localhost:3000](http://localhost:3000)** to preview.

## Stack

* **Framework**: Next.js 16 (App Router, Turbopack)
* **Styling**: Tailwind CSS 4
* **Animation**: Framer Motion
* **Docs**: Fumadocs
* **Icons**: Lucide React
* **Fonts**: Geist Sans & Geist Mono

## Structure

```
├─ app/
│  ├─ page.tsx              # Home — hero + sign-in demo
│  ├─ products/             # Products page
│  ├─ blog/                 # Blog posts
│  └─ docs/[[...slug]]/     # Documentation (MDX)
│
├─ components/
│  ├─ landing/              # Marketing components
│  ├─ docs/                 # Documentation components
│  ├─ ui/                   # Shared primitives
│  └─ icons/                # Brand icons & logo
│
├─ content/                 # MDX documentation files
│
├─ lib/
│  ├─ source.ts             # Fumadocs content source
│  └─ utils.ts              # Utilities
│
└─ public/
   └─ branding/             # Logo assets (SVG + PNG)
```

## Scripts

```bash
pnpm dev          # Start dev server (Turbopack)
pnpm build        # Production build
pnpm start        # Serve production build
pnpm lint:fix     # Lint & auto-fix with Biome
```

## Deployment environment

Configure these variables in the deployment environment for authentication and
database-backed features:

```dotenv
TURSO_DATABASE_URL=libsql://your-database.turso.io
TURSO_AUTH_TOKEN=your-turso-auth-token
```

Do not rely on `.env` files being present in deployment builds. Rotate any
database or authentication secrets that may have been committed or pasted into
a log, then add replacement values through the hosting provider's secret
manager.

### Cloudflare Workers

The docs app uses the OpenNext Cloudflare adapter. In Cloudflare Workers Builds,
set the build command to `pnpm --dir docs cf:build` and the deploy command to
`pnpm --dir docs cf:deploy`. Add the environment variables above as Worker
build secrets and runtime secrets.