# OnlineMarket

OnlineMarket is a full-stack training project built as a local MVP for authentication flow and дальнейшего development toward a marketplace-style application.

The project uses a separate frontend and backend inside one root workspace:

- `api` — backend
- `client` — frontend

## Implemented MVP

### Backend
- Node.js + Express
- MongoDB running locally
- backend based on `georgesimos/nodejs-starter`
- user registration
- user login
- protected current-user endpoint
- logout endpoint
- local development setup via `.env`

### Frontend
- React + TypeScript + Vite
- `/register`
- `/login`
- `/home`
- registration via UI
- login via UI
- protected route for `/home`
- redirect logic for authenticated / unauthenticated users
- logout flow
- token and user data stored in `localStorage`

---

## Project structure

```text
OnlineMarket/
├── api/
└── client/

Tech stack
Backend

Node.js

Express

MongoDB

Mongoose

JWT

Nodemon

Frontend

React

TypeScript

Vite

React Router DOM

API routes

POST /api/users — register user

POST /api/auth/login — login user

GET /api/users/me — get current user by token

POST /api/auth/logout — logout current user

Local requirements

Before running the project locally, make sure you have:

Node.js installed

Git installed

MongoDB installed locally and running


Local setup

1. Clone repository

git clone https://github.com/Dmytro0702/OnlineMarket.git
cd OnlineMarket

2. Run MongoDB locally

The backend uses the following local MongoDB connection:

mongodb://127.0.0.1:27017/nodejs-starter

Make sure MongoDB is running before starting the backend.

3. Backend setup

Go to the backend folder:

cd api

Install dependencies:

npm install

Create .env based on .env.example.

Example .env:

BASE_URL=http://localhost:8080
MONGODB_URI=mongodb://127.0.0.1:27017/nodejs-starter
JWT_SECRET=your_long_random_secret

Run backend in development mode:

npm  run dev

Backend runs on:

http://localhost:8080

4. Frontend setup

Open a new terminal and go to the frontend folder:

cd client

Install dependencies:

npm install

Run frontend in development mode:

npm run dev

Frontend runs on:

http://localhost:5173
How to test the MVP
Register

Open:

http://localhost:5173/register

Create a new user.

Login

Open:

http://localhost:5173/login

Login with an existing user.

Home

After successful login, user is redirected to:

http://localhost:5173/home
Logout

Use the logout button on the Home page.

Current auth flow

user registers via /register

after successful registration, user is redirected to /login

user logs in via /login

token and user data are stored in localStorage

authenticated user is redirected to /home

unauthenticated user is redirected away from /home

authenticated user is redirected away from /login and /register

logout clears auth data and redirects to /login

Current project status

This repository contains the first working full-stack MVP and serves as the baseline for further marketplace development.

The current focus was:

use an existing backend template

understand and adapt the template structure

connect MongoDB locally

implement and verify the auth flow end-to-end

connect backend and frontend locally

Next planned steps

improve frontend structure

extract reusable API helpers

improve auth state handling

improve styles and UI

move from auth MVP to marketplace features

Author

Dmytro Ivashchenko