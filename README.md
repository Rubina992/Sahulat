# Sahulat

Sahulat is a MERN + Socket.IO everyday-services marketplace. It includes customer/provider/admin roles, provider document applications, booking lifecycle history, wallet payments, notifications, and an admin summary dashboard.

## Demo accounts

- Admin: `admin@sahulat.pk` / `Admin@123`
- Customer: `customer@sahulat.pk` / `Customer@123`
- Provider: `provider@sahulat.pk` / `Provider@123`

## Seed data

The seed script loads the Sahulat Data Pack service catalogue and 30 synthetic providers. Set `SAHULAT_DATA_DIR` to a custom clean-data folder if it is not in the standard Downloads location.

```powershell
cd server
npm run seed
npm start
```

```powershell
cd client
npm run dev
```

The app runs at `http://localhost:3000` and the API at `http://localhost:5000`.

## AI declaration

This project was built with assistance from Copilot SDK in VS Code. Core implementation and code were reviewed locally before submission.

## Requirements

- Node.js and npm
- MongoDB connection string

## Run the backend

```powershell
cd server
Copy-Item .env.example .env
```

Set `MONGO_URI` and a private `JWT_SECRET` in `server/.env`, then run:

```powershell
npm install
npm run dev
```

The API starts at `http://localhost:5000`.

## Run the frontend

In another terminal:

```powershell
cd client
npm install
npm run dev
```

Open `http://localhost:3000`. To use a non-default API address, set
`NEXT_PUBLIC_API_URL` in `client/.env.local`.

## Deploy the backend and frontend

1. In Render, create a Blueprint from this repository. Render reads `render.yaml`
   and asks for `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, and `ADMIN_INVITE_CODE`.
   Set `CLIENT_URL` to the final Vercel production URL (for example,
   `https://your-project.vercel.app`). Keep the other values private; do not
   commit them to the repository.
2. After Render deploys the `sahulat-api` service, confirm its health check at
   `<render-service-url>/api/health` returns `status: "OK"`.
3. In Vercel, keep the project root directory as the repository root. The
   included `vercel.json` installs the frontend from `client/package-lock.json`
   and builds its Next.js app from `client`.
4. Add `NEXT_PUBLIC_API_URL` in Vercel with the Render service's public URL
   (for example, `https://sahulat-api.onrender.com`), without a trailing slash.
   Apply it to the environments you use, then redeploy: Next.js embeds this
   value in the frontend build. The Render `CLIENT_URL` must match the Vercel
   site origin exactly so browser API and Socket.IO requests pass CORS.

## Features

- User registration, login, and logout
- Create and search categorized posts
- Add comments to posts
- Delete your own posts and comments
- View your profile and posts
