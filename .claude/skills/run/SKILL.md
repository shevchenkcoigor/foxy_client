---
name: run
description: Use when launching or running the foxy_client dev server — covers correct startup command and port configuration
---

# Running foxy_client

## Environment

Variables come from `~/.config/foxy_client/.env`, one file shared by all worktrees (`envDir` in `vite.config.ts`).
A `.env` in the checkout is not read. Create the file once:

```bash
mkdir -p ~/.config/foxy_client
cp -n .env.example ~/.config/foxy_client/.env   # then fill in the values
chmod 600 ~/.config/foxy_client/.env
```

To override one value for a run: `VITE_APP_SERVER_URL=http://localhost:8000 npm run dev`.

## Dev server

```bash
npm run dev
```

This reads `vite.config.ts` automatically, which sets port **5174** and `host: true`:

```ts
server: {
    host: true,
    port: 5174
}
```

App is available at: http://localhost:5174/

## Important: never pass `--port` explicitly

```bash
# ❌ WRONG — CLI flag overrides vite.config.ts
npm run dev -- --port 5173

# ✅ CORRECT — config file is used as-is
npm run dev
```

CLI `--port` takes precedence over `vite.config.ts`. Always use plain `npm run dev` so the configured port is respected.

## Sentry warnings on startup

The following warnings are harmless — `VITE_APP_SENTRY_DSN` is intentionally empty in development:

```
[sentry-vite-plugin] Warning: No auth token provided.
```
