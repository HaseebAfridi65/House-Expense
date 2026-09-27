# Ghar Kharcha — House Construction Expense Management System

A production-ready, full-stack web app for a family to record, track, and
monitor expenses while building a house. Everyone who's authorized can log
in, add expenses, mark them paid, and see where the money is going.

## 1. Project Overview

Ghar Kharcha is a shared household ledger for a construction project. It
answers three questions at a glance: how much has been spent in total, how
much of that is paid vs. still owed, and what happened today. Family members
log in with email/password, add an expense in a few taps, and the dashboard,
expense list, and reports stay in sync automatically.

## 2. Features

- Email/password authentication via Supabase Auth, with protected routes and persistent sessions
- Add, view, edit, and delete expenses
- Mark an expense Paid or Pending (payment date is managed automatically and consistently — a pending expense can never carry a payment date, and vice versa)
- Dashboard with total/paid/pending/today's totals, today's activity breakdown, an expense trend chart, and a paid-vs-pending chart
- Expense list with search, status filter, date-range filter (today / this week / this month / custom), and sorting
- Reports page with a custom date range, totals, counts, and a monthly bar chart
- Fully responsive: collapsible drawer navigation on mobile, stacking cards, scrollable tables
- Loading, empty, and error states on every data-driven view
- Delete confirmation dialog — nothing is removed without an explicit confirm

## 3. Technology Stack

**Frontend:** React 18, Vite, Material UI (MUI) v6, MUI X Charts & Date Pickers, React Router, Axios, Day.js

**Backend:** Node.js, Express, Supabase JS client (service role), layered into routes → controllers → services

**Database & Auth:** Supabase (PostgreSQL + Row Level Security + Supabase Authentication)

**Suggested deployment:** Vercel (frontend), Render/Railway (backend), Supabase (database)

## 4. Project Structure

```
house-expense-manager/
├── frontend/               React + Vite + MUI app
│   └── src/
│       ├── components/     common/ dashboard/ expenses/ layout/
│       ├── pages/          Login/ Dashboard/ Expenses/ Reports/ Settings/
│       ├── services/       api.js, supabaseClient.js, *Service.js
│       ├── hooks/          useExpenses.js
│       ├── context/        AuthContext.jsx
│       ├── theme/          theme.js
│       └── routes/         AppRoutes.jsx, ProtectedRoute.jsx
├── backend/                Express REST API
│   └── src/
│       ├── config/         Supabase admin client
│       ├── controllers/    thin request handlers
│       ├── services/       business logic + Supabase queries
│       ├── middleware/     auth, validation, error handling
│       ├── validators/     expense payload validation
│       └── routes/         expenses, dashboard, reports
├── supabase/
│   └── migrations/         0001_init.sql (schema, constraints, RLS)
└── README.md
```

## 5. Supabase Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings → API** and copy the **Project URL**, the
   **anon public key**, and the **service_role key**.
3. Go to **Authentication → Providers** and make sure **Email** is enabled.
4. Go to **Authentication → Users** and manually invite/create an account
   for each family member (email + password) — this app doesn't expose a
   public sign-up page on purpose, since access should stay limited to
   authorized family members.

## 6. Database Setup

1. Open the Supabase **SQL Editor**.
2. Paste the contents of `supabase/migrations/0001_init.sql` and run it.
   This creates the `expenses` table, the status/payment-date consistency
   constraint, indexes, and Row Level Security policies that require an
   authenticated session for every operation.

## 7. Authentication Setup

Authentication is handled entirely by Supabase:

- The frontend uses the **anon key** with `@supabase/supabase-js` to sign
  users in and to hold the session (`src/context/AuthContext.jsx`).
- Every API request from the frontend attaches the current session's
  access token as `Authorization: Bearer <token>` (`src/services/api.js`).
- The backend verifies that token against Supabase on every request
  (`backend/src/middleware/auth.js`) using the **service_role key**, which
  never leaves the server.

## 8. Environment Variables

**backend/.env** (copy from `backend/.env.example`):
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

**frontend/.env** (copy from `frontend/.env.example`):
```
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Never commit real `.env` files — only the `.env.example` templates are
checked in.

## 9. Frontend Installation

```bash
cd frontend
npm install
cp .env.example .env   # then fill in your values
```

## 10. Backend Installation

```bash
cd backend
npm install
cp .env.example .env   # then fill in your values
```

## 11. Local Development

In two terminals:

```bash
# Terminal 1
cd backend
npm run dev        # starts the API on http://localhost:5000

# Terminal 2
cd frontend
npm run dev        # starts the app on http://localhost:5173
```

Log in with one of the family member accounts you created in Supabase Auth.

## 12. Deployment Instructions

### 13. Vercel (frontend)

1. Push this repo to GitHub.
2. In Vercel, import the repo and set the **root directory** to `frontend`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add the three `VITE_*` environment variables from step 8 in Vercel's project settings.

### 14. Backend deployment (Render / Railway)

1. Create a new **Web Service** pointing at this repo with root directory `backend`.
2. Build command: `npm install`. Start command: `npm start`.
3. Add the environment variables from step 8 (`SUPABASE_URL`,
   `SUPABASE_SERVICE_ROLE_KEY`, `PORT`, `NODE_ENV=production`, and
   `CORS_ORIGIN` set to your deployed Vercel URL).
4. Once deployed, update `VITE_API_URL` in Vercel to point at this
   service's URL + `/api`, and redeploy the frontend.

### 15. Supabase configuration for production

- Nothing changes in Supabase itself between local and production — the
  same project, tables, and RLS policies serve both, since the service
  role key (used only by the backend) and anon key (used only by the
  frontend) are environment-specific but point at the same database.
- Double-check under **Authentication → URL Configuration** that your
  production frontend URL is added to the allowed redirect URLs if you
  later add magic-link or OAuth sign-in.

## Notes on scope

This app intentionally does not include inventory management, payroll,
invoicing, tax handling, supplier management, or AI features — it is
focused purely on recording and tracking construction expenses, kept
simple enough for non-technical family members to use day to day.
