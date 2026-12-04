# Deployment Guide

This project uses Render for the backend and PostgreSQL database, and Vercel for the React frontend.

## 1. Backend and Database — Render

### PostgreSQL Database

1. Create a PostgreSQL database on Render.
2. Copy the Internal Database URL.
3. Keep the connection URL private.

### Backend Web Service

1. Connect the GitHub repository:
   clifftonmaina-dot/library-management-system
2. Select the main branch.
3. Set the Root Directory to api.

Build Command:

npm ci && npx prisma generate && npx prisma migrate deploy && npm run build
Start Command:

npm run start:prod
Configure these environment variables:

- DATABASE_URL: Render PostgreSQL Internal Database URL.
- JWT_SECRET: Securely generated secret.

Deploy the service.

Live API:  
https://library-management-system-b01x.onrender.com

## 2. Frontend — Vercel

1. Import the GitHub repository into Vercel.
2. Set the Root Directory to client.
3. Select Vite as the framework preset.

Build Command: npm run build

Output Directory: dist

Install Command: npm install

Add this environment variable:

- Name: VITE_API_URL
- Value: https://library-management-system-b01x.onrender.com

Deploy the project.

Live Frontend:  
https://library-management-system-jet-iota.vercel.app

## 3. Database Seeding

The Prisma seed script creates five genres and fifteen sample books.

To seed the database, run:

npx prisma db seed
Use the correct database connection and never commit credentials to GitHub.

## 4. Deployment Configuration

- The backend uses the PORT environment variable provided by Render.
- CORS is enabled in the backend.
- The frontend reads the API URL from VITE_API_URL.
- Prisma migrations run during the Render build.

## 5. Deployment Verification

The deployed application was checked for:

- API availability.
- Book catalogue retrieval.
- Frontend loading.
- User registration and login.
- Borrowing requests.
- Study-space bookings.

## 6. Deployment Notes

The Render PostgreSQL database was created using the free plan. Check its expiry and service limits in the Render dashboard.

Free hosting services may spin down after inactivity.