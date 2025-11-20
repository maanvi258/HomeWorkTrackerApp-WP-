# Homework Tracker

Full-stack React + Express app for tracking homework with tasks, filters, pomodoro, streak heatmap, and calendar.

## Requirements
- Node.js >= 18
- npm >= 9
- MongoDB (local or Atlas) *(optional in dev – see Memory Mode below)*

## Project Setup
```
cd C:/dev
git clone <repo> homework-tracker
cd homework-tracker
```

### Frontend
```
cd frontend
npm install
npm run dev
```
- Served on http://localhost:5173
- Tailwind theme colors `primary (#1e3a8a)` and `dark (#000000)`
- Env: create `.env` (optional) with `VITE_API_URL`

### Backend
```
cd backend
cp .env.example .env   # update values
npm install
npm run dev
```
- Express API on http://localhost:5000
- Required env vars: `PORT`, `JWT_SECRET`, `CLIENT_URL`
- **No Mongo yet?** Leave `MONGO_URI` empty or set `DATA_MODE=memory` to run with an in-memory store (non-persistent) and a fallback JWT secret (`dev-secret`).

### Seed Data
```
cd backend
npm run seed
```
Creates a test user (student@example.com / password123) plus sample tasks for heatmap/testing.
> Seed requires MongoDB. When running memory mode, just register a new account through the UI instead.

## Available Scripts
- `frontend` – `npm run dev`, `npm run build`, `npm run preview`
- `backend` – `npm run dev`, `npm start`, `npm run seed`

## Features
- JWT auth (register/login)
- CRUD tasks with filters, completion toggle, pomodoro session increments
- Dashboard with quick add form, upcoming tasks, pomodoro timer, heatmap
- Tasks page with subject/date filters and sorting
- Calendar view + quick add
- Tailwind-styled dark UI with blue accents

## Dev Tips
- Ensure MongoDB running locally or use Atlas connection string
- For Windows/PowerShell, set execution policy if `npx` blocked: `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`
- Keep repo outside OneDrive/Documents to avoid path issues

## Deployment Notes
- Configure environment variables in production (never commit actual secrets)
- Set CORS `CLIENT_URL` to deployed frontend origin
- Consider adding HTTPS, rate limiting, and logging for production usage