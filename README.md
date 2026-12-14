# TaskFlow

TaskFlow is a React and Express task manager backed by MongoDB.

## First run

1. Install dependencies in `server` and `client` (`npm install` in each folder).
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`, `JWT_SECRET`, and `CSRF_SECRET`. Keep the two secrets at least 32 characters long. Add the computer's public IP to MongoDB Atlas Network Access.
3. Start the backend with `start_server.bat`.
4. Start the frontend with `start_client.bat`, then open the Vite URL printed in that window (normally `http://localhost:5173`).

The Vite development server proxies `/api` to `http://localhost:5000`, so the browser sends the API and authentication cookies through the same origin. If Vite selects a different port, the backend permits local development origins.

## Environment

`server/.env` supports `PORT` (default `5000`), `CLIENT_URL` (default `http://localhost:5173`), and optional `DNS_SERVERS` (default `8.8.8.8,8.8.4.4`). Set `DNS_SERVERS` to a DNS resolver available on your network if those public resolvers are blocked. Set `DB_NAME` only when the database name in the MongoDB URI should be overridden.

`client/.env` uses `VITE_API_URL=/api` for local development. For a separately deployed API, set it to that API's `/api` URL and configure the server's `CLIENT_URL` to the frontend origin.

## Check the backend

Open `http://localhost:5000/api/health`. A usable backend returns `status: "running"` and `database: "connected"`. The backend does not start listening until MongoDB connects, so inspect the server window for Atlas URI, Network Access, or DNS errors if it fails to start.
