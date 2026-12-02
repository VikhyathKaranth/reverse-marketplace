# Reverse Marketplace

React + TypeScript frontend with Node.js API functions and PostgreSQL persistence. The Vercel deployment serves the frontend and API from one project; Neon PostgreSQL provides persistent shared data. MongoDB and MongoDB Compass are not used.

## Run locally

1. Install Node.js 20 or later.
2. Create a Neon PostgreSQL database, then copy `backend/node-service/.env.example` to `backend/node-service/.env`.
3. Replace the placeholder `DATABASE_URL` with the connection string from Neon and set a private `JWT_SECRET`. Keep this `.env` file local; it is ignored by Git.
4. Install dependencies and start the frontend and API together:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The combined command starts the Node API on `http://localhost:5001` too. It creates the required tables on its first API request. `npm run dev:web` and `npm run dev:api` are available when you need to run or troubleshoot one service separately.

## Deploy to Vercel

1. Push this repository to GitHub and import it into Vercel. Keep the project root directory set to the repository root.
2. Add a Neon PostgreSQL database through the Vercel Marketplace integration and connect it to this Vercel project. Ensure the connection string is available as `DATABASE_URL`.
3. Add a long, random `JWT_SECRET` under Vercel Project Settings > Environment Variables for Production and Preview.
4. Deploy. `vercel.json` builds the Vite app, serves the catch-all Node API from `api/[...path].js`, and rewrites frontend routes to the SPA entry point.

The deployed frontend calls `/api` on the same Vercel domain. Do not set `VITE_NODE_API_URL` for this setup. Existing MongoDB data is not migrated automatically.

## Backend note

Vercel runs the Node API as serverless functions; it does not run the Spring Boot service as a long-lived application. The current frontend no longer calls Spring Boot, so `backend/springboot-service/` is not needed for this Vercel deployment and can remain in the repository as a separate project.
