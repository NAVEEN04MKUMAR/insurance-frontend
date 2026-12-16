# Insurance Frontend

React + Vite forms for creating, loading and editing insurance quotes (common, building and package cover) through the [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend) REST API (MySQL).

## Overview

This project is the insurance-quoting client of a two-frontend, one-backend system:

| Repository | Role |
| --- | --- |
| [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend) | Express API: insurance quotes on MySQL, product CRUD on MongoDB |
| **insurance-frontend** (this repo) | Insurance quote forms |
| [product-frontend](https://github.com/NAVEEN04MKUMAR/product-frontend) | Product CRUD screen |

A broker enters a customer, one or more insured locations and the policies (with amounts) for each location. The backend generates a customer reference number, stores one row per policy line, and returns the quote grouped by location, which this app displays and lets you edit.

## Quick start (clone and run)

**Prerequisites**

- [Node.js](https://nodejs.org/) 18 or newer (Vite 5 needs 18+; tested with Node 24 / npm 11)
- [MySQL 8](https://dev.mysql.com/downloads/mysql/) - **required**: every quote is stored in MySQL by [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend). This app does not need MongoDB (that is only for [product-frontend](https://github.com/NAVEEN04MKUMAR/product-frontend)).

**1. Start the backend first** (terminal 1). Create the database and tables with the backend's `db/schema.sql`, then set the `DB_*` values in its `.env` (full table in the backend's [Quick start](https://github.com/NAVEEN04MKUMAR/product-backend#quick-start-clone-and-run)):

```bash
git clone https://github.com/NAVEEN04MKUMAR/product-backend.git
cd product-backend
npm install
mysql -u root -p < db/schema.sql      # PowerShell: mysql -u root -p -e "source db/schema.sql"
cp .env.example .env                  # PowerShell: Copy-Item .env.example .env
```

In `product-backend/.env` set `DB_HOST=localhost`, `DB_PORT=3306`, `DB_USER` / `DB_PASSWORD` (your MySQL account) and `DB_NAME=insurance` (the database `schema.sql` creates). Then:

```bash
npm start                             # API listening on http://localhost:3001/api
                                      # Connected to MySQL database "insurance"
```

**2. Start this app** (terminal 2):

```bash
git clone https://github.com/NAVEEN04MKUMAR/insurance-frontend.git
cd insurance-frontend
cp .env.example .env          # macOS / Linux / Git Bash
```

```powershell
Copy-Item .env.example .env   # Windows PowerShell
```

`.env` contains `VITE_API_URL=http://localhost:3001/api` (the backend URL including `/api`, also the default).

```bash
npm install
npm run dev                   # VITE ... ready, Local: http://localhost:5174/
```

**3. Open** `http://localhost:5174` (it redirects to `/common`). The three pages talk to these backend routes:

| Page | Create | Load by reference | Update a location |
| --- | --- | --- | --- |
| `/common` | `POST /api/common` | `GET /api/get-data/:ref` | `PUT /api/update-common` |
| `/building` | `POST /api/building` | `GET /api/get-building-data/:ref` | `PUT /api/update-building-data` |
| `/package` | `POST /api/package` | `GET /api/get-package-data/:ref` | `PUT /api/update-package-data` |

Create a quote with a customer name, a location and at least one policy with an amount; the response shows the generated `AIC-CUST-...` reference, which you can paste into **Load quote** later.

**Troubleshooting**

- `Insurance database (MySQL) is not configured. Set DB_HOST, DB_USER, DB_PASSWORD and DB_NAME.` - the backend's `.env` is missing the `DB_*` values; fill them in and restart the backend.
- `Database is unavailable. Please try again later.` - MySQL is not running or the credentials / `DB_NAME` are wrong (the backend console shows `MySQL connection failed: <code>`).
- `Database tables are missing. Run db/schema.sql first.` - run the `mysql ... db/schema.sql` command above.
- `Cannot reach the API. Is product-backend running?` - start the backend, or fix `VITE_API_URL` and restart `npm run dev`.
- CORS errors - this app uses port 5174 so it can run next to product-frontend (5173), and the backend's default `CLIENT_ORIGIN` allows both. If 5174 is busy, Vite moves to the next free port; free 5174 or add the new origin to `CLIENT_ORIGIN`.

For full details see [Getting started](#getting-started).

## Features

- Three quote flows, linked from the top navigation:
  - **Common** (`/common`): health, motor, home, life and travel policies; multiple locations per customer
  - **Building** (`/building`): building policies (homeowners, landlord, commercial, property, flood) combined with common policies; multiple locations per customer
  - **Package** (`/package`): one location with any mix of building and common policies
- "Add customer" creates a quote; "Add location" adds a location to an existing reference
- Load any saved quote by its customer reference number
- Edit a saved location: rename it, change amounts, add or remove policies
- Optional broker details (the API falls back to neutral sample values)
- Quote summary per location with section names and totals
- API success and error messages are shown in the page (validation errors, unknown reference, database unavailable)

## Tech stack

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1-5A29E4?logo=axios&logoColor=white)

React 18, React Router 6, Axios, PropTypes, Vite 5, ESLint 9.

## Project structure

```
src/
├── api.js                        # axios instance (VITE_API_URL) + error message helper
├── App.jsx                       # header navigation and routes
├── index.css                     # app styles
├── main.jsx                      # React entry point
└── insurance/
    ├── policyCatalog.js          # available policies (id, type, section)
    ├── QuoteForm.jsx             # shared create / load / edit logic for every flow
    ├── PolicySelector.jsx        # policy checkboxes with amount inputs
    ├── QuoteSummary.jsx          # saved quote grouped by location
    ├── CommonInsurance.jsx       # /common  - endpoints + request body for the common flow
    ├── BuildingInsurance.jsx     # /building
    └── PackageInsurance.jsx      # /package
```

Each page only describes its endpoints, policy catalogue and request body; `QuoteForm` holds the shared state handling. The quote on screen is always the one returned by the API.

## API used

All responses use the backend's `{ success, data | message }` shape.

| Flow | Create | Load | Update a location |
| --- | --- | --- | --- |
| Common | `POST /api/common` | `GET /api/get-data/:customerreferenceno` | `PUT /api/update-common` |
| Building | `POST /api/building` | `GET /api/get-building-data/:customerreferenceno` | `PUT /api/update-building-data` |
| Package | `POST /api/package` | `GET /api/get-package-data/:customerreferenceno` | `PUT /api/update-package-data` |

Request and response bodies are documented in the [product-backend README](https://github.com/NAVEEN04MKUMAR/product-backend#api-reference).

## Getting started

### Prerequisites

- Node.js 18+
- A running [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend) with MySQL configured and `db/schema.sql` applied; this app's origin (`http://localhost:5174`) must be in the backend's `CLIENT_ORIGIN`

### Install and run

```bash
npm install
cp .env.example .env    # then edit if your API runs elsewhere
npm run dev             # http://localhost:5174
```

The dev server uses port 5174 so it can run next to product-frontend (5173).

### Environment variables

| Name | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of product-backend, including `/api` | `http://localhost:3001/api` |

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## What I learned

- Modelling a multi-location insurance quote (customer -> locations -> policies) in a form
- Sharing one form component between three flows by passing configuration instead of copying code
- Avoiding stale React state: passing values explicitly (for example the reference to `fetchQuote`) and rendering what the API returns
- Keeping a single, consistent request/response contract between frontend and backend

## Optimization ideas

**Performance**
- `QuoteForm.jsx` keeps about a dozen `useState` values in one 300-line component, so every keystroke re-renders the policy list and the quote summary. Splitting it into smaller components (memoised `PolicySelector` and `QuoteSummary` with `React.memo`) or a `useReducer` would limit re-renders.
- Load the three pages with `React.lazy` so each flow is its own chunk (the build is currently one JavaScript file of about 238 kB).

**UX and accessibility**
- Disable **Create quote** until a customer, a location and at least one policy with an amount are filled in, and show the message next to the field that is missing.
- Copy-to-clipboard for the generated `AIC-CUST-...` reference, and remember the last loaded reference in the URL (for example `/common?ref=...`) so a quote can be reopened by link.
- Errors already use `role="alert"`; give success notices `role="status"` too.

**Code quality**
- Vitest + React Testing Library tests for `QuoteForm` with axios mocked: create, load and update flows, and the `selectedPolicies()` mapping.
- Share the request/response shapes with the backend (TypeScript types or a zod schema) instead of keeping `policyCatalog.js` in sync by hand.

**DevOps**
- A GitHub Actions workflow running `npm ci`, `npm run lint` and `npm run build`; a `docker-compose.yml` in product-backend with MySQL would let this app be tried without installing MySQL.

## Possible improvements

- Delete a location or a whole quote
- Load the policy catalogue from the API instead of a static file
- Premium calculation and a printable quote summary
- Component tests with Vitest and React Testing Library
