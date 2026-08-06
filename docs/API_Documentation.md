# Movie Ticket Booking System API Documentation

## Overview

This document describes the backend API endpoints for the Movie Ticket Booking System.
The API is built using Express and connects to Supabase for data storage, Redis for seat locking and caching, and Groq for AI recommendations.

## Base URL

- `http://localhost:5000/api`

## Endpoints

### 1. Get All Movies

- Method: `GET`
- Endpoint: `/movies`
- Description: Retrieve the list of all available movies.
- Response: JSON array of movie objects.

### 2. Get Movie by ID

- Method: `GET`
- Endpoint: `/movies/:id`
- Description: Retrieve details for a specific movie by its ID.
- Response: JSON object with movie details.

### 3. Get Shows by Movie

- Method: `GET`
- Endpoint: `/shows/movie/:movieId`
- Description: Retrieve all shows available for a specific movie.
- Response: JSON array of show objects.

### 4. Get Seats by Show

- Method: `GET`
- Endpoint: `/shows/:showId/seats`
- Description: Retrieve seat availability for a show.
- Response: JSON array of seat objects.

### 5. Lock Seats

- Method: `POST`
- Endpoint: `/bookings/lock-seats`
- Description: Temporarily lock selected seats to prevent other users from booking them.
- Request Body:
  ```json
  {
    "show_id": 1,
    "seat_numbers": ["A1", "A2"]
  }
  ```
- Response: JSON object indicating lock success or failure.

### 6. Book Tickets

- Method: `POST`
- Endpoint: `/bookings/book-tickets`
- Description: Book selected seats and store the booking in the database.
- Request Body: JSON object containing booking details, such as user ID, show ID, seat numbers, and payment details.
- Response: JSON object with booking confirmation details.

### 7. Cancel Booking

- Method: `POST`
- Endpoint: `/bookings/cancel-booking`
- Description: Cancel an existing booking and free reserved seats.
- Request Body:
  ```json
  {
    "booking_id": 123
  }
  ```
- Response: JSON object indicating cancellation success or failure.

### 8. Recommend Movie

- Method: `POST`
- Endpoint: `/recommend-movie`
- Description: Get AI-powered movie recommendations from Groq based on user preferences or history.
- Request Body:
  ```json
  {
    "user_id": 1
  }
  ```
- Response: JSON object containing recommended movies.

## Socket.IO Events

### bookingConfirmed

- Event: `bookingConfirmed`
- Description: Sent by the server when a booking is successfully confirmed.
- Payload: JSON object with booking status, booking details, and confirmation message.

### seatBooked

- Event: `seatBooked`
- Description: Broadcast when seats are booked to update connected clients.
- Payload: JSON object containing `show_id` and `seat_numbers`.

### bookingCancelled

- Event: `bookingCancelled`
- Description: Broadcast when a booking is cancelled to update seat availability.
- Payload: JSON object with `booking_id` and cancellation message.

## Notes

- Ensure the backend server is running before calling these endpoints.
- The frontend uses `src/services/api.js` to interact with these endpoints.
- If the backend host or port changes, update the frontend API `baseURL` accordingly.
