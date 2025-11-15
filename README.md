# Power Supply Dashboard (Vite)

## Install & Run

```
npm install
npm run dev
```

Open: `http://localhost:5173/`

## Environment Variables

- `VITE_API_URL` or `REACT_APP_API_URL` — backend base URL (default `/api`)
- `VITE_SOCKET_URL` or `REACT_APP_SOCKET_URL` — Socket.IO URL (default `window.location.origin`)

## Notes

- Legacy repository is isolated under `src/legacy/legacy-src` and `src/legacy/legacy-public` and does not affect the build.
- The app falls back to `src/mocks/*` when backend is unavailable.
