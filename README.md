# Shopora - Full Stack E-commerce Store

A full stack e-commerce web application built with the MERN stack.

## Tech stack
- Frontend: React (Vite), React Router, Axios, custom CSS
- Backend: Node.js, Express
- Database: MongoDB Atlas with Mongoose

## Features (Stage 1)
- Product catalogue with 20 sample products
- Search, category filter, sorting and pagination
- Product details page
- Responsive, modern UI with loading skeletons

## Coming next
- User login with admin and customer roles
- Admin panel with image upload
- Shopping cart and checkout
- Orders, payments (Razorpay test mode), reviews

## How to run
Backend:
  cd server
  npm install
  copy .env.example to .env and fill it in
  npm run seed      (adds sample products, run once)
  npm run dev

Frontend (new terminal):
  cd client
  npm install
  npm run dev

Open http://localhost:5173
