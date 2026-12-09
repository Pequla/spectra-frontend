# Spectra v2 — frontend

Vue 3 / TypeScript / Vite / Bootstrap 5 / Font Awesome / xterm.js.

## Development

```bash
cp .env.example .env
bun install
bun run dev
```

Open http://localhost:5700. Vite proxies `/api` and `/ws` to the local backend on port 5100.

## Build

```bash
bun run type-check
bun run build
```

Deploy `dist/` behind an HTTPS reverse proxy. Serve `index.html` for client routes, and proxy `/api/` and `/ws/` to the backend (preserve paths). Enable WebSocket upgrade support and appropriate idle timeouts. `VITE_BACKEND_BASE_URL=/api` is the recommended same-origin setting. If using a separate origin, set `FRONTEND_ORIGIN` in backend `.env` to the frontend origin, and rebuild with the API URL. Never publish the backend's `.env` or database dump.

All pages are English, with responsive Bootstrap tables and no administrator/group management pages. The terminal viewport needs one small custom height rule. The terminal requires an updated Ubuntu node speaking the WebSocket protocol described in the backend README.

On Edit address, copy or rotate the token under Device integration. Rotation invalidates existing clients. The endpoint is `GET /api/public/device/status` with `X-Token` (not JWT).

The source was statically syntax-checked, but an actual dependency install and Vue production build were not possible in the generation environment. Run the commands above before deployment.
