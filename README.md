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

## Possible improvements

- Delete a location or a whole quote
- Load the policy catalogue from the API instead of a static file
- Premium calculation and a printable quote summary
- Component tests with Vitest and React Testing Library
