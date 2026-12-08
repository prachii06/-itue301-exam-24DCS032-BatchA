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

## Performance Evidence (Task 2 – Lazy Loading)

| Build | Main JS bundle size |
| --- | --- |
| Before lazy loading (eager import) | `186.36 kB` (`59.31 kB` gzip) |
| After lazy loading (`React.lazy` + `Suspense`) | `186.12 kB` (`59.59 kB` gzip) + `DoctorPanel` chunk `1.42 kB` (`0.57 kB` gzip) |

### Chrome DevTools Slow 3G Verification Steps
1. Run `npm run preview` (or `npm run dev`) in `MediSlot/frontend`.
2. Open Chrome DevTools → **Network** tab, set throttling to **Slow 3G**, and check **Disable cache**.
3. Log in as a **Doctor** on `/login` and navigate to `/doctor`.
4. Observe that `DoctorPanel-*.js` is downloaded only when `/doctor` is opened, while `"Loading doctor tools..."` is displayed during the fetch.

