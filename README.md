# GrantFlow (React + Redux frontend, Express + SQLite backend)

Research grant, ethics review, budget and publication compliance platform.

## Project structure
```
grantflow/
├── backend/                     Express API + SQLite
│   ├── server.js                starts the server
│   ├── .env.example
│   └── src/
│       ├── app.js               express app, mounts routes, serves frontend/dist if built
│       ├── core.js              env, database schema, token helpers, auth middleware
│       ├── db/seed.js           demo users, calls and a sample proposal
│       ├── services/proposalService.js   proposal view, compliance score, access checks
│       └── routes/              auth, calls, proposals, items (ethics/finance/delivery), reports
└── frontend/                    React + Redux Toolkit (Vite)
    └── src/
        ├── app/store.js         Redux store
        ├── api/client.js        fetch wrapper with login token
        ├── features/            auth, calls, proposals (+ tabs), analytics, ui: each with its slice
        ├── components/          Layout, Toasts, ConfirmProvider, shared UI pieces
        └── pages/               Login, Dashboard, Calls, Proposals, ProposalDetail, Analytics, Audit
```

## Requirements
Node.js 22 LTS or newer (https://nodejs.org).

## Run in development (two terminals)
Terminal 1, backend:
```
cd backend
npm install
copy .env.example .env        (Mac/Linux: cp .env.example .env)
npm start
```
Terminal 2, frontend:
```
cd frontend
npm install
npm run dev
```
Open http://localhost:5173 (Vite forwards `/api` calls to the backend on port 3000).

## Run as one app (production style)
```
cd frontend
npm install
npm run build
cd ../backend
npm install
npm start
```
Open http://localhost:3000. The backend serves the built frontend from `frontend/dist`.

## Database
SQLite is created automatically at `backend/data/grantflow.db` with demo data. No setup needed. To reset, stop the backend and delete that file.

## Demo accounts (password `Passw0rd!`)
admin@, researcher@, supervisor@, reviewer@, ethics@, finance@ `grantflow.test`

## Environment variables (backend/.env)
`PORT` (default 3000), `SESSION_SECRET` (set a long random string), `DB_FILE` (default `data/grantflow.db`).
If the backend runs on another port, start the frontend with `VITE_API=http://localhost:PORT npm run dev`.

## Notes
- Uploaded documents are stored as file names only. Add real storage (for example `multer`) for production.
- The similarity check is a placeholder (`/api/proposals/:id/similarity`); connect a plagiarism API there.
- Public registration allows every role except admin; restrict it before real use.
