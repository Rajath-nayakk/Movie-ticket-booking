# Movie Ticket Booking System

## 1. Project Title

**Movie Ticket Booking System using Supabase, Redis, Socket.IO and Groq AI**

---

## 2. Objective

> The objective of this project is to develop a backend-based Movie Ticket Booking System that allows users to view movies, check seat availability, lock seats temporarily, book tickets, cancel bookings, and receive real-time booking confirmations. The project also integrates AI-based movie recommendations using the Groq API. Redis is used for caching and concurrency control, while Supabase (PostgreSQL) is used for data storage.

---

## 3. Technologies Used

| Technology | Purpose |
| --- | --- |
| Node.js | Backend Runtime |
| Express.js | REST API framework |
| Supabase (PostgreSQL) | Database |
| Redis | Seat locking and caching |
| Socket.IO | Real-time notifications |
| Groq API | AI movie recommendation |
| Postman | API testing |

---

## 4. System Architecture

The system follows a backend-driven architecture with real-time updates and AI integration.

```
                User
                  │
                  ▼
             Express Server
                  │
      ┌───────────┼───────────┐
      │           │           │
      ▼           ▼           ▼
  Supabase      Redis      Groq API
(PostgreSQL)   (Cache)      (AI)
      │
      ▼
 Socket.IO Event
      │
      ▼
 Browser Notification
```

---

## 5. Database Schema

The backend stores movie, show, seat, user, booking, and booking-seat relationships in Supabase.

### Movies

| Column | Type |
| --- | --- |
| movie_id | Integer |
| title | Text |
| genre | Text |
| language | Text |
| duration | Integer |
| rating | Decimal |

---

### Shows

| Column | Type |
| --- | --- |
| show_id | Integer |
| movie_id | FK |
| theatre_name | Text |
| show_time | Timestamp |

---

### Seats

| Column | Type |
| --- | --- |
| seat_id | Integer |
| show_id | FK |
| seat_number | Text |
| status | AVAILABLE / BOOKED |

---

### Users

| Column | Type |
| --- | --- |
| user_id | Integer |
| name | Text |
| email | Text |

---

### Bookings

| Column | Type |
| --- | --- |
| booking_id | Integer |
| user_id | FK |
| show_id | FK |
| total_amount | Decimal |
| status | CONFIRMED / CANCELLED |

---

### Booking_Seats

| Column | Type |
| --- | --- |
| booking_id | FK |
| seat_id | FK |

---

## 6. Redis Usage

Redis is used for seat-locking and caching to support fast concurrent booking flows.

### Seat Locking

Redis temporarily locks selected seats for 5 minutes to prevent multiple users from booking the same seat.

Example key:

```
seat:1:A3
```

TTL:

```
300 seconds
```

### Caching

Available seat information is cached in Redis to reduce database queries and improve response time. This helps the app respond faster for seat availability requests and lowers load on Supabase.

---

## 7. Event Flow

Socket.IO delivers real-time booking updates after a booking or cancellation.

```
User Books Ticket
        │
        ▼
Book Ticket API
        │
        ▼
Booking Stored
        │
        ▼
Socket.IO Event
        │
        ▼
Browser Receives
Booking Confirmed
```

---

## 8. AI Integration

The Groq API is used to recommend movies based on the user's booking history and preferred genres. The backend sends a prompt to Groq, and the AI returns suitable movie recommendations.

---

## 9. API List

| API | Method |
| --- | --- |
| `/api/movies` | GET |
| `/api/movies/:id` | GET |
| `/api/shows/movie/:movieId` | GET |
| `/api/shows/:showId/seats` | GET |
| `/api/bookings/lock-seats` | POST |
| `/api/bookings/book-tickets` | POST |
| `/api/bookings/cancel-booking` | POST |
| `/api/recommend-movie` | POST |
| Socket.IO `bookingConfirmed` | Event |

---

## 10. Project Workflow

```
Get Movies

↓

View Seats

↓

Lock Seat (Redis)

↓

Book Ticket

↓

Store Booking

↓

Socket.IO Notification

↓

AI Recommendation
```

---

## 11. Conclusion

> The Movie Ticket Booking System demonstrates backend development using Express.js, Supabase, Redis, Socket.IO, and Groq AI. It implements RESTful APIs, concurrency control through Redis, real-time event notifications using Socket.IO, and AI-powered movie recommendations. The project fulfills all the assignment requirements while following the MVC architecture.
