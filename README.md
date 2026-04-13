# SOLTECH SaaS Platform

Full-stack SaaS application with:
- **Frontend**: React + Vite + Tailwind + shadcn-style UI
- **Backend**: Node.js + Express.js API
- **Auth + Database**: Firebase Authentication + Firestore (via Firebase Admin SDK)

Everything in dashboard modules (products, categories, discounts, summary metrics) is now fetched from the Node/Express API backed by Firestore.

## Architecture

- `frontend/` - complete frontend application
- `backend/` - complete backend API service
- `frontend/src/lib/firebaseClient.js` - Firebase web SDK auth client
- `frontend/src/lib/apiClient.js` - authenticated API client for Node backend
- `backend/src/config/firebaseAdmin.js` - Firebase Admin initialization
- `backend/src/routes/` - modular API routes

## Tech Stack

### Frontend
- React 18
- Vite 5
- React Router
- Tailwind CSS + `tailwindcss-animate`
- shadcn-style local UI primitives
- React Hook Form

### Backend
- Node.js
- Express.js
- Firebase Admin SDK
- Helmet, CORS, compression, rate limiting, morgan

## Setup

## 1) Frontend install

```bash
cd frontend
npm install
cd ..
```

## 2) Backend install

```bash
cd backend
npm install
cd ..
```

## 3) Frontend environment (`frontend/.env`)

```env
VITE_API_BASE_URL=http://localhost:4000/api

VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id

VITE_LANDING_AB_VARIANT=A
VITE_ENABLE_STICKY_CTA=true
```

## 4) Backend environment (`backend/.env`)

```env
PORT=4000
CORS_ORIGIN=http://localhost:5173

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

## Run

### Start backend

```bash
cd backend
npm run dev
```

### Start frontend

```bash
cd frontend
npm run dev
```

### Build frontend

```bash
cd frontend
npm run build
```

## API Endpoints

Base: `/api`

- `GET /health`
- `POST /auth/sync-user` (protected)
- `GET /dashboard/summary` (protected)
- `GET /products` (protected)
- `POST /products` (protected)
- `GET /categories` (protected)
- `POST /categories` (protected)
- `GET /discounts` (protected)
- `POST /discounts` (protected)
- `POST /auth/revoke-session` (protected, forced logout)
- `GET /auth/org-users` (protected, admin-only organization user list)
- `GET /auth/orgs` (protected, superadmin-only org list)
- `PATCH /auth/users/:uid/access` (protected, superadmin-only role/org update)

### Role model

- `superadmin`
- `organization_admin`
- `staff`

Write operations (`POST /products`, `POST /categories`, `POST /discounts`) require:
- `superadmin` or `organization_admin`

Organization multitenancy is enforced with `orgId` scope on:
- products
- categories
- discounts
- dashboard summary aggregation

Protected routes require Firebase ID token in header:

`Authorization: Bearer <token>`

## A/B Conversion Feature Flags

- `VITE_LANDING_AB_VARIANT=A|B`
- `VITE_ENABLE_STICKY_CTA=true|false`

Manual override for testing:
- `/?variant=A`
- `/?variant=B`

## Firebase Studio Workflow

1. Create Firebase project
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Create service account key
5. Put credentials in `server/.env`
6. Start backend and frontend
7. Sign up/login from app to sync users and access protected APIs

## Firestore Indexes

The repository includes `firestore.indexes.json` for key collections:
- `products`
- `categories`
- `discounts`
- `users`

Deploy indexes with Firebase CLI (if configured):

```bash
firebase deploy --only firestore:indexes
```

## Firestore Security Rules

Rules file:
- `firestore.rules`

Deploy rules:

```bash
firebase deploy --only firestore:rules
```

## Seed Initial Data

Run seed script from backend:

```bash
cd backend
npm run seed
```

This seeds starter docs for:
- products
- categories
- discounts

Optional scoped seed org:

```bash
SEED_ORG_ID=my-org npm run seed
```

## Optimization Highlights

- Route-level lazy loading
- Chart lazy loading
- Skeleton and empty states for perceived speed
- IntersectionObserver-based reveal animations
- API security middleware: helmet, rate limits, auth verification
- Compression enabled on backend responses
