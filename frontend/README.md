# Movie Ticket Booking Frontend

This is the React frontend for the Movie Ticket Booking application.
It is built with Vite and uses React Router for client-side navigation.

## Stack

- React
- Vite
- React Router
- Axios
- Socket.IO Client
- ESLint

## Prerequisites

- Node.js 18+ installed
- npm installed
- Backend server running at `http://localhost:5000`

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the app at:
   ```
   http://localhost:5173
   ```

## Available Scripts

- `npm run dev` — start the Vite development server
- `npm run build` — build the production bundle
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build locally

## App Pages

- `/` — home page with hero and feature overview
- `/movies` — movie list page
- `/movies/:id` — movie details page
- `/booking/:movieId` — booking and seat selection page
- `/booking-success` — booking confirmation page
- `/recommendation` — AI-backed recommendation page

## API Integration

The frontend uses `src/services/api.js` to call backend endpoints:

- `GET /api/movies`
- `GET /api/movies/:id`
- `GET /api/shows/movie/:movieId`
- `GET /api/shows/:showId/seats`
- `POST /api/bookings/lock-seats`
- `POST /api/bookings/book-tickets`
- `POST /api/bookings/cancel-booking`
- `POST /api/recommend-movie`

## Project Structure

- `src/App.jsx` — route definitions and main layout
- `src/components/` — reusable UI components
- `src/pages/` — page-level views
- `src/services/` — API and socket service helpers
- `public/` — static assets

## Notes

- The frontend expects the backend API at `http://localhost:5000`.
- If the backend is running on a different host or port, update the `baseURL` in `src/services/api.js`.
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
