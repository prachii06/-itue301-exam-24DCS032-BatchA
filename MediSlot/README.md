# MediSlot – Clinic Appointment Booking System

MediSlot is a full-stack Clinic Appointment Booking System built with React, Vite, Node.js, Express, and MongoDB.

## Technology Stack

- **Frontend:** React, Vite, React Router DOM
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** `jsonwebtoken`, `bcrypt`
- **Caching:** `node-cache`
- **Background Processing:** Native Node.js `EventEmitter`

## Installation

1. **Backend**
   ```bash
   cd MediSlot/backend
   npm install
   cp .env.example .env
   ```

2. **Frontend**
   ```bash
   cd MediSlot/frontend
   npm install
   cp .env.example .env
   ```

## Run Commands

- **Backend (production):** `npm start` (runs `node server.js`)
- **Backend (development):** `npm run dev` (runs `nodemon server.js`)
- **Frontend (development):** `npm run dev` (runs `vite`)
- **Frontend (build):** `npm run build`

