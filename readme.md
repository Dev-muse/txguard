# TxGuard 🛡️

**TxGuard** is an enterprise-grade, real-time transaction monitoring and risk detection engine. Built on a modern serverless edge architecture, it enables financial compliance teams to inspect high-throughput transaction streams, filter by risk severity, and take immediate defensive actions (e.g., flagging or blocking suspicious activity).

---

## 🏗️ Architecture

```text
[ React 19 + TanStack Query UI ]
                │
                ▼ (HTTP / JSON)
[ Cloudflare Workers + Hono Edge API ]
                │
                ▼ (HTTP Driver)
[ Neon Serverless PostgreSQL + Drizzle ORM ]
```

- **Edge Native API**: Runs on Cloudflare Workers with ultra-low latency cold starts using the lightweight Hono framework.
- **Serverless Database**: Powered by Neon PostgreSQL, utilizing stateless HTTP connections to prevent connection exhaustion in serverless environments.
- **Type Safety & Integrity**: End-to-end type safety guaranteed by Drizzle ORM and runtime payload validation with Zod.
- **Monorepo Setup**: Managed via pnpm Workspaces for strict dependency management and clean package isolation.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, TanStack Query (v5), Tailwind CSS |
| **Backend** | Hono, Cloudflare Workers runtime |
| **Database & ORM** | Neon PostgreSQL, Drizzle ORM, Drizzle Kit |
| **Validation** | Zod, @hono/zod-validator |
| **Tooling** | pnpm, TypeScript, Vitest, MSW |

## 📁 Repository Structure

```
txguard/
├── api/                      # Cloudflare Worker API package
│   ├── src/
│   │   ├── db/              # Drizzle schema definitions & DB client
│   │   │   ├── schema/      # Table definitions & enums
│   │   │   └── index.ts     # Neon HTTP client + Drizzle instance
│   │   └── index.ts         # Hono route definitions & Zod validators
│   ├── drizzle.config.ts    # Drizzle Kit migration configuration
│   └── wrangler.toml        # Cloudflare Workers environment setup
├── web/                      # React dashboard package
│   ├── src/
│   │   ├── components/      # Presentational UI components
│   │   ├── hooks/           # Custom TanStack Query hooks
│   │   └── test/            # MSW & Vitest integration tests
│   ├── vite.config.ts       # Vite bundler configuration
│   └── README.md            # Package-specific documentation
├── pnpm-workspace.yaml      # Workspace declaration
└── package.json             # Global script orchestrator
```

## 🚀 Quickstart

### Prerequisites

- Node.js (v18+ recommended)
- pnpm installed globally (`npm i -g pnpm`)

### Installation & Setup

```bash
# Clone the repository
git clone https://github.com/dev-muse/txguard.git
cd txguard

# Install dependencies across all workspace packages
pnpm install
```

### Configure Environment Variables

Create a `.dev.vars` file inside the `api/` package:

```env
DATABASE_URL=postgres://user:password@ep-your-endpoint.neon.tech/neondb?sslmode=require
```

## 💻 Development Workflow

Start the frontend dashboard from the workspace root:

```bash
pnpm --filter web run dev
# Dashboard running at http://localhost:5173
```

Start the backend API from the workspace root:

```bash
pnpm --filter api run wrangler dev
# API running at http://localhost:8787
```

> Note: The API uses a same-origin `/api` proxy in development. If the API is not running, the dashboard will display connection errors instead of transaction data.

## 🧪 Testing

Run frontend integration tests using Vitest and Mock Service Worker (MSW):

```bash
pnpm --filter web test
```

## 📄 License

Distributed under the MIT License. See LICENSE for details.
