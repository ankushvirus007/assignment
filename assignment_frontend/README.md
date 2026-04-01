# Assignment Frontend

React + Vite frontend for viewing and filtering transactions.

## Features

- Fetches transactions from the backend API.
- Filters transactions by category.
- Displays transaction list and category totals.
- Handles loading and error states.

## Tech Stack

- React 19
- Vite 8
- ESLint

## Prerequisites

- Node.js 18+ (recommended)
- npm
- Backend API running on `http://localhost:3000`

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the app at:

   `http://localhost:5173`

## API Integration

Frontend requests are made to `/api/v1/transactions`.

Vite is configured with a dev proxy that forwards `/api/*` requests to:

`http://localhost:3000`

This avoids CORS issues during local development.

## Available Scripts

- `npm run dev` - Run the app in development mode.
- `npm run build` - Build the production bundle.
- `npm run preview` - Preview the production build locally.
- `npm run lint` - Run ESLint checks.
