# Movie Ticket Booking Backend

This is the backend API for the Movie Ticket Booking application.
It provides movie browsing, show/seat retrieval, booking workflows, AI recommendations, and real-time notifications via Socket.IO.

## Stack

- Node.js
- Express
- Supabase (`@supabase/supabase-js`)
- Redis
- Socket.IO
- GROQ SDK
- Morgan
- CORS

## Prerequisites

- Node.js 18+ installed
- npm installed
- Supabase project with a `movies` table and related booking data
- Redis available for caching or seat-locking support

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in `backend/` with the following values:
   ```env
   SUPABASE_URL=<your_supabase_url>
   SUPABASE_KEY=<your_supabase_key>
   REDIS_URL=<your_redis_connection_url>
   REDIS_PASSWORD=<your_redis_password>
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm start` — run `node server.js`
- `npm run dev` — run `nodemon server.js`

## Default Backend URL

- `http://localhost:5000`

## API Endpoints

### Movies
- `GET /api/movies` — fetch all movies
- `GET /api/movies/:id` — fetch a movie by ID

### Shows
- `GET /api/shows/movie/:movieId` — fetch shows for a specific movie
- `GET /api/shows/:showId/seats` — fetch available seats for a show

### Bookings
- `POST /api/bookings/lock-seats` — lock seats before booking
- `POST /api/bookings/book-tickets` — create a ticket booking
- `POST /api/bookings/cancel-booking` — cancel an existing booking

### AI
- `POST /api/recommend-movie` — get AI-backed movie recommendations

## Real-time Events

Socket.IO is initialized in `server.js` and emits events such as:

- `bookingConfirmed`
- `seatBooked`
- `bookingCancelled`

This allows frontend clients to receive live updates when bookings change.

## Project Structure

- `server.js` — main server and Socket.IO setup
- `config/` — Supabase and Redis configuration
- `controllers/` — request handlers for each route
- `models/` — data access and booking logic
- `routes/` — Express route definitions
- `services/` — shared logic and external integrations
- `middleware/` — request validation and error handling

## Notes

- The frontend expects this backend to run on `http://localhost:5000`.
- Ensure Supabase credentials are valid and Redis is reachable before starting the server.
