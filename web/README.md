# TxGuard Web Dashboard

The TxGuard frontend is a React 19 dashboard built with Vite and TanStack Query. It provides a real-time interface for monitoring transactions, filtering by risk level and status, and managing flagged activity.

For project overview, architecture, and setup instructions, see the [root README](../readme.md).

## 🛠️ Tech Stack

- **React 19** — UI framework
- **Vite** — Build tool & dev server
- **TanStack Query (v5)** — Data fetching & caching
- **Tailwind CSS** — Styling
- **Lucide Icons** — Icon library

## 📁 Package Structure

```
web/
├── src/
│   ├── components/       # Presentational UI components
│   ├── hooks/            # Custom TanStack Query hooks
│   ├── test/             # MSW & Vitest integration tests
│   ├── App.tsx           # Root application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles
├── vite.config.ts        # Vite bundler configuration
└── package.json          # Package dependencies & scripts
```

## 🚀 Development

```bash
# Start the dev server
pnpm dev:web
```

The dashboard will be available at `http://localhost:5173`.

## 🧪 Testing

```bash
# Run integration tests
pnpm --filter web exec vitest run
```
