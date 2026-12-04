# Library Management System

A full-stack library management application that allows users to browse books, manage reading lists, submit borrowing requests and book study spaces.

## Live Application

- Frontend: https://library-management-system-jet-iota.vercel.app
- Backend API: https://library-management-system-b01x.onrender.com

## Features

- Browse books and view book details.
- Search books by title or author.
- Filter books by genre.
- User registration and login.
- JWT-based authentication.
- Role-based access for PATRON and LIBRARIAN users.
- Reading list with local storage persistence.
- Book borrowing requests.
- Fine calculation.
- Study-space booking with conflict checks.
- Form validation and API error handling.

## Technologies

Backend
- Node.js, NestJS and TypeScript
- PostgreSQL and Prisma ORM
- JWT, Passport and bcrypt
- class-validator

Frontend
- React and Vite
- JavaScript
- React Router
- CSS

Deployment
- Render: backend and PostgreSQL
- Vercel: frontend

## Project Structure

- api/ — NestJS backend, Prisma and tests
- client/ — React frontend
- README.md — Project documentation
- DEPLOYMENT.md — Deployment instructions
- CONTRIBUTIONS.md — Contributor record

## Local Setup

### Requirements
- Node.js and npm
- PostgreSQL

### Backend

cd api
npm install
Create api/.env with:

DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
Run migrations and generate Prisma Client:

npx prisma migrate deploy
npx prisma generate
npx prisma db seed
npm run start:dev
The backend runs at http://localhost:3000 by default.

### Frontend

In another terminal:

cd client
npm install
Create client/.env:

VITE_API_URL=http://localhost:3000
Start the frontend:

npm run dev
## Sample Data

The seed script creates five genres and fifteen sample books.

## Testing

From the api/ directory:

npm test
npm run test:e2e
The verified test run completed with five unit tests and one end-to-end test passing.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md).

## Screenshots

Screenshots of the deployed application should be added before submission, including the catalogue, authentication, borrowing and study-space booking pages.

## Sustainable Development Goal

This project supports UN Sustainable Development Goal 4: Quality Education by helping users access library resources and manage learning activities.

## Author

Cliffton Maina

GitHub: https://github.com/clifftonmaina-dot 