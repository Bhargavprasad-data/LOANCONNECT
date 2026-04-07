# LoanConnect

LoanConnect is a loan comparison and application web app for Indian users. It helps customers compare bank offers, calculate loan eligibility, and apply for loans from top banks in one place.

## What LoanConnect Does

- Shows a modern landing page with key loan features and partner banks.
- Lets users check their loan eligibility based on income and credit score.
- Displays available banks and loan products for comparison.
- Provides authenticated users a dashboard to track loan applications.
- Protects sensitive routes via authentication and admin-only access.

## Core Features

- Loan eligibility checker
- Bank comparison and loan application flow
- Secure user authentication
- User dashboard for loan status and history
- Admin panel for privileged users
- Clean React + Tailwind UI with animated sections

## Project Structure

- `client/` — React front-end using Vite
- `server/` — Express back-end API

## Getting Started

### Start the frontend

```bash
cd client
npm install
npm run dev
```

Open the app at `http://localhost:5173`.

### Start the backend

```bash
cd server
npm install
node server.js
```

For automatic reload during development:

```bash
cd server
npx nodemon server.js
```

## How it works

1. Users visit the React app in the browser.
2. They can explore the homepage, register, and log in.
3. The eligibility page evaluates loan readiness.
4. Authenticated users apply for loans and view application status in the dashboard.
5. Admin users can access the admin panel for extra control.

## Notes

- The frontend and backend run separately.
- The client expects the backend API to be available at the configured server URL.
- The favicon is served from `client/public/favicon.svg`.
