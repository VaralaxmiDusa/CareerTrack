# CareerTrack — Job Application Management System

A full-stack MERN application to organize job applications, track interview progress, and understand your job search through dashboard analytics.

## Features
- Secure account registration and login (bcrypt password hashing + JWT sessions)
- Private, user-scoped application records
- Create, read, update and delete applications
- Search by company, role or location; filter by status; sort by date
- Dashboard KPIs and status/activity charts
- Track job URL, recruiter/contact, follow-up date, notes, location, job type and package
- Responsive interface for desktop and mobile
- Health-check endpoint and environment-based configuration

## Stack
React 18, Vite, Recharts, Axios, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs.

## Requirements
Node.js 18+, npm, and MongoDB local or Atlas.

## Run locally
1. Open a terminal in the `CareerTrack` project root.
2. Install dependencies once:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
3. Copy `server/.env.example` to `server/.env` and set a unique long `JWT_SECRET` and your `MONGO_URI`.
4. Copy `client/.env.example` to `client/.env` only if your API URL differs from the default.
5. From the project root, run `start.bat` on Windows. Or run `npm run dev` in separate `server` and `client` terminals.
6. Open http://localhost:5173 and create your account.

## Environment variables
Backend:
- `PORT` — API port (default 5000)
- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — long, random secret used to sign sessions
- `CLIENT_URL` — allowed frontend origin (comma-separated origins supported)

Frontend:
- `VITE_API_URL` — API base URL (default `http://localhost:5000/api`)

Never commit `.env` files or production secrets.

## API
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Sign in |
| GET | `/api/auth/me` | Yes | Current account |
| GET/POST | `/api/applications` | Yes | List/create own applications |
| GET/PUT/DELETE | `/api/applications/:id` | Yes | Read/update/delete own application |

## Deploy
- Deploy the Express server on Render, Railway or another Node host.
- Provision MongoDB Atlas and set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`.
- Deploy the Vite client on Vercel or Netlify and set `VITE_API_URL` to the deployed API `/api` URL.
- Add the deployed frontend origin to `CLIENT_URL`.
- Use HTTPS and a strong production JWT secret. Do not use local MongoDB in production.

## Important migration note
On the first account registration against an existing local database, legacy application records without an owner are assigned to that first account so existing demo data remains visible. New records are isolated by account.

## Project structure
```text
CareerTrack/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── Auth.jsx
└── server/                 # Express API
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── server.js
```
