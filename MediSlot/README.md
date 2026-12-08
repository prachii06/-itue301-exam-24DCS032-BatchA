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

## Backend API Documentation (Task 3)

### Architecture
MVC-style layered separation inside `MediSlot/backend/`:
- `routes/` → HTTP route definitions and middleware attachment
- `controllers/` → Request/response handling
- `services/` → Business logic and isolated data access (`memoryStore.js` adapter, to be replaced by Mongoose in Task 4)
- `middleware/` → `requestLogger.js`, `authGuard.js`, `authorize.js`, `validateAppointment.js`, `errorHandler.js`

### Endpoints
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Public | Register a new patient (`role` forced to `patient`, password hashed with `bcrypt`) |
| `POST` | `/api/v1/auth/login` | Public | Authenticate user and issue `1h` JWT (`{ id, role }`) |
| `GET` | `/api/v1/doctors` | Public | List available doctors and consultation fees |
| `PATCH` | `/api/v1/doctors/:id` | Doctor | Toggle doctor `isAvailable` status |
| `POST` | `/api/v1/appointments` | Patient | Book appointment (validated, conflict-checked, server-side fee) |
| `GET` | `/api/v1/appointments/my` | Patient | List authenticated patient's appointments |
| `PATCH` | `/api/v1/appointments/:id/cancel` | Owner (Patient) | Cancel own `booked` appointment |
| `PATCH` | `/api/v1/appointments/:id/status` | Doctor | Advance status (`booked` → `checked-in` → `in-consultation` → `completed`) |

### HTTP Status Codes Used
`200` (OK), `201` (Created), `400` (Validation / Bad Request), `401` (Missing/Invalid/Expired JWT), `403` (Forbidden Role/Ownership), `404` (Not Found), `409` (Slot Conflict / Duplicate Email), `500` (Server Error).

### Richardson Maturity Model
MediSlot's API is at **Level 2 (HTTP Verbs & Status Codes)**. It exposes distinct resource URIs (`/doctors`, `/appointments`) and uses proper HTTP methods (`GET`, `POST`, `PATCH`) with semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`), without HATEOAS hypermedia links (Level 3).

## MongoDB & Mongoose Persistence (Task 4)

### Setup & Seeding
1. Ensure MongoDB is running locally at `MONGO_URI` (default `mongodb://127.0.0.1:27017/medislot`).
2. Run the repeatable seed script:
   ```bash
   cd MediSlot/backend
   node utils/seed.js
   ```
   This seeds 4 doctors (including 1 unavailable doctor) and a seeded doctor login (`ananya@medislot.com` / `Doctor@123`) without creating duplicates on reruns.

### Schemas & Compound Indexes
- **User (`models/User.js`):** `name`, `email` (unique, lowercase), `password` (`select: false`), `phone` (10-digit regex), `role` (`patient | doctor | admin`, default `patient`), `timestamps: true`.
- **Doctor (`models/Doctor.js`):** `name`, `specialization`, `consultationFee` (min `100`, max `5000`), `isAvailable` (default `true`), `timestamps: true`.
- **Appointment (`models/Appointment.js`):** `appointmentNo` (unique), `patientId` (ref `User`), `doctorId` (ref `Doctor`), `date` (normalized to midnight UTC), `timeSlot` (8 allowed slots), `visitType` (`in-person | video`), `fee` (min `0`), `status` (`booked | checked-in | in-consultation | completed | cancelled`), `timestamps: true`.
  - **Compound Indexes:** `{ doctorId: 1, date: 1, timeSlot: 1 }` and `{ patientId: 1, date: -1 }` (non-unique slot index so cancelled slots can be rebooked).

### Business Rules & Error Handling
- **Conflict Check:** Rejects (`409`) if an active (`status: { $ne: 'cancelled' }`) appointment exists for the same `doctorId`, normalized `date`, and `timeSlot`.
- **Server-Side Fee:** `in-person` = `100%` of `consultationFee`; `video` = `Math.round(consultationFee * 0.8)`.
- **Cancellation & Transitions:** Only the owning patient can cancel a `booked` appointment (`PATCH /cancel`). Doctors advance status strictly in order: `booked` → `checked-in` → `in-consultation` → `completed`.
- **Mongoose Error Mapping:** `ValidationError` → `400`, duplicate key (`11000`) → `409`, `CastError` → `400`, unexpected → `500` (no stack traces).

## Caching, Event-Driven Background Work & Scaling Analysis (Task 5)

### In-Memory Caching (`node-cache`)
- `GET /api/v1/doctors` is cached in `services/cacheService.js` under key `doctors:all` with a **60-second TTL**.
- Responses include `X-Cache: MISS` when fetched from MongoDB and `X-Cache: HIT` when served from memory.
- `PATCH /api/v1/doctors/:id` calls `cache.del('doctors:all')` so the next `GET` is a `MISS` with updated availability.

### Postman Response-Time Evidence (Fill After Running in Postman)
| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | _pending_ | _pending_ |
| 2 | _pending_ | _pending_ |
| 3 | _pending_ | _pending_ |
| **Average** | _pending_ | _pending_ |

_Interpretation:_ Cached `HIT` responses avoid MongoDB round-trips and serialization overhead, reducing response latency compared to `MISS` queries.

### Event-Driven Reminder (`EventEmitter`)
- `events/appointmentEvents.js` exports a shared `AppointmentEmitter` instance.
- `listeners/reminderListener.js` is registered once in `server.js` and listens for `'appointment-booked'` after `Appointment.create()` succeeds, simulating a 2-second SMS reminder with `[REMINDER] start` and `[REMINDER] done` logs while returning HTTP `201` immediately.

### Scaling Analysis (3 Backend Instances Behind a Load Balancer)
With three backend instances, `node-cache` is isolated per process and becomes inconsistent across instances, so it should be replaced by a shared **Redis** cache. Similarly, an in-process `EventEmitter` only notifies the local instance and should be replaced by an external message broker (e.g., **Redis Streams / RabbitMQ / BullMQ**). Concurrent bookings for the same doctor, date, and slot across different instances can bypass the application-level `findOne` check (race condition), requiring a **MongoDB partial unique index** (`status: { $ne: 'cancelled' }`) or **MongoDB transactions/locking**. Removing in-memory state keeps every backend instance **stateless** and horizontally scalable.

