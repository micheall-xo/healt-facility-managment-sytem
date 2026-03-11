# St Luke Hospital Employee Management System

Full-stack employee management system for St Luke Hospital in Musanze, Rwanda. The project includes:

- A React + Vite frontend with Tailwind CSS
- A Node.js + Express backend
- MongoDB persistence for staff records and session storage
- Session-based authentication
- Axios-based frontend to backend communication

## Project structure

```text
backend/   Express API, Mongo models, session auth
frontend/  React UI, Tailwind styling, Axios integration
```

## Setup

1. Copy `backend/.env.example` to `backend/.env`.
2. Ensure MongoDB is running locally, or update `MONGODB_URI`.
3. Install dependencies with `npm install`.
4. Run the backend with `npm run dev:backend`.
5. Run the frontend with `npm run dev:frontend`.

## Default admin login

- Username: `admin`
- Password: `ChangeMe123!`

Change those values in `backend/.env` before using the app in a real environment.
