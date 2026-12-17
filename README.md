# Ride Matching Engine

A backend API for a ride-hailing workflow. Passengers can request rides, the service calculates an estimated fare and searches for nearby drivers, and eligible drivers can accept a booking. MongoDB stores users and bookings; Redis supports driver proximity search and tracks which drivers were notified.

The API can send live ride-request notifications through the companion [Ride Matching WebSocket Server](https://github.com/Ayhampt/ride-matching-websocket-server).

## Features

- Passenger and driver registration with role-based access.
- Login with signed access and refresh tokens delivered in HTTP-only cookies.
- Cookie-based access-token refresh.
- Passenger ride creation with distance-based fare estimation.
- Nearby-driver lookup using Redis geospatial data (5 km default search radius).
- Driver location updates and booking acceptance restricted to notified drivers.
- Correlation-aware application logging and a health-check endpoint.

## Tech stack

- Node.js (ES modules) and Express 5
- MongoDB with Mongoose
- Redis with ioredis geospatial commands
- JWT, bcrypt, and cookie-based authentication
- Winston with daily rotating log files
- Socket.IO notification service integration

## Architecture

```mermaid
flowchart LR
    Client[Passenger or driver client] --> API[Express API]
    API --> Mongo[(MongoDB)]
    API --> Redis[(Redis: nearby drivers and notified-driver sets)]
    API -->|POST ride notifications| WS[Ride Matching WebSocket Server]
    Driver[Driver client] -->|location updates and booking acceptance| API
    Passenger[Passenger client] -->|registration, login, ride request| API
```

When a passenger requests a ride, the API calculates the route distance and fare, saves a pending booking, finds drivers near the pickup point, records the notified driver IDs in Redis, and asks the WebSocket service to send notifications. When a notified driver accepts, the booking is atomically assigned if it is still pending.

## Requirements

- Node.js 18 or later
- MongoDB
- Redis
- The companion WebSocket service on port `3001` for live driver notifications

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/ride_matching
   REDIS_HOST=localhost
   REDIS_PORT=6379
   ACCESS_TOKEN_SECRET=replace-with-a-long-random-secret
   REFRESH_TOKEN_SECRET=replace-with-another-long-random-secret
   ACCESS_TOKEN_EXPIRES_IN=15m
   REFRESH_TOKEN_EXPIRES_IN=7d
   JWT_ISSUER=uber-backend
   JWT_AUDIENCE=uber-clients
   NODE_ENV=development
   ```

   `PORT`, `MONGO_URI`, and both JWT secrets should be set. Redis defaults to `localhost:6379`; token expiration, issuer, audience, and `NODE_ENV` have application defaults.

3. Start the API:

   ```bash
   npm run dev
   ```

   The API is available at `http://localhost:3000` with the configuration above. The companion WebSocket service should be running at `http://localhost:3001` to deliver ride notifications.

The development CORS configuration currently permits `http://localhost:3001` with credentials. Adjust it in `app.js` to match your frontend origin.

## API

All routes are prefixed with `/api/v1`. Protected routes accept the access token from the `accessToken` cookie or an `Authorization: Bearer <token>` header. Role-restricted endpoints require the corresponding passenger or driver role.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/healthcheck` | Public | Check that the API is responding |
| `POST` | `/auth/register` | Public | Register a passenger or driver |
| `POST` | `/auth/login` | Public | Authenticate and set access/refresh cookies |
| `POST` | `/auth/refresh` | Refresh cookie | Issue a new access token |
| `POST` | `/auth/logout` | Public | Log out and clear auth cookies |
| `POST` | `/passenger/ride` | Passenger | Create a ride and find nearby drivers |
| `POST` | `/driver/location` | Driver | Update the driver's coordinates |
| `POST` | `/driver/confirm` | Driver | Accept a booking for which the driver was notified |

### Register

`POST /api/v1/auth/register`

```json
{
  "name": "Alex Driver",
  "email": "alex@example.com",
  "password": "use-a-strong-password",
  "role": "driver"
}
```

`role` must be `driver` or `passenger`; passwords must be at least 8 characters. Passwords are hashed before being stored.

### Update driver location

`POST /api/v1/driver/location`

```json
{
  "latitude": 40.7128,
  "longitude": -74.006
}
```

Latitude and longitude must be valid numeric coordinates. The location is stored in Redis for proximity searches and in the driver's MongoDB profile.

### Request a ride

`POST /api/v1/passenger/ride`

```json
{
  "source": {
    "latitude": 40.7128,
    "longitude": -74.006
  },
  "destination": {
    "latitude": 40.7306,
    "longitude": -73.9352
  }
}
```

The API creates a pending booking, calculates distance using the Haversine formula, estimates fare using `50 + (distance in km × 10)`, and looks for drivers within 5 km of the pickup. The response includes the booking and nearby-driver results. Live notification delivery requires the companion WebSocket server.

### Accept a booking

`POST /api/v1/driver/confirm`

```json
{
  "bookingId": "booking-mongodb-id"
}
```

Only a driver recorded as notified for the booking can accept it. Acceptance is limited to a pending, unassigned booking, so only one driver can claim it.
