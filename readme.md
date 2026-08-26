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