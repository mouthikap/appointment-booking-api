# Appointment Booking REST API

A secure backend REST API built with **Node.js**, **Express**, **MongoDB Atlas**, and **JWT Authentication** for managing user accounts and medical appointments.

## Features
- **User Authentication:** Secure registration (`bcryptjs`) and login with JWT token generation.
- **Protected Routes:** Custom JWT middleware to restrict appointment actions to logged-in users.
- **Appointment Management:** Book, view, and cancel appointments.

## API Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive a JWT token
- `POST /api/appointments/book` - Book an appointment (Protected)
- `GET /api/appointments` - View all appointments (Protected)
- `DELETE /api/appointments/:id` - Cancel an appointment (Protected)
