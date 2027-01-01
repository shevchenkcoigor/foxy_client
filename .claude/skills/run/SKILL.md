---
name: run
description: Use when launching or running the foxy_client dev server, or when the app needs its API (foxy_server on WSL through an SSH tunnel) — covers startup commands and ports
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

## Backend: foxy_server on WSL

The API runs on the Windows + WSL2 machine (`ssh win-wsl`), not on the Mac, which cannot build it. Set
`VITE_APP_SERVER_URL=http://localhost:8080` (`.env.example` says 8000) and reach the server through an SSH tunnel.

1. Check whether it is already up: `curl -sf 'http://localhost:8080/api/v1/item?limit=1'`. If it answers, use it and
   do not start or stop anything.
2. Otherwise start it in the background (`foxy-server` is the user's alias of this command for a terminal):

   ```bash
   ssh -tt -o ExitOnForwardFailure=yes -L 8080:localhost:8080 win-wsl projects/foxy_server/foxy_server/scripts/run-server.sh
   ```

   `-tt` is needed without a terminal: it makes the server stop when the `ssh` process is stopped.
3. When done, stop only the process you started.

It runs the debug build of the main clone on WSL as it is, which can be older than `dev`. Rebuilding or migrating
changes the user's clone and database: ask first. Machine notes: `dev-playbook/machines/win-wsl`.

The end-to-end tests use their own server and ports: see `e2e/README.md`.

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

## Sentry

`VITE_APP_SENTRY_DSN` is intentionally empty in development. With it empty the Sentry Vite plugin is not loaded, and a
build uploads nothing. A build with a DSN is a release build and uploads source maps (needs `SENTRY_AUTH_TOKEN`).
