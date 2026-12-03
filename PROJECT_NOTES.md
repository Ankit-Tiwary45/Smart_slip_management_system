# Digital Prescription & Medical Record System — Complete Notes

---

## 1. Project Overview

A full-stack MERN application that digitizes the prescription and medical record process. Three types of users — patients, doctors, and admins — each with their own dashboards and role-based access.

### Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + TailwindCSS + React Router v6 |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (access token + refresh token) |
| File Storage | Cloudinary |
| PDF Generation | PDFKit |
| QR Code | `qrcode` npm package |
| AI Chatbot | Google Gemini 1.5 Flash (`@google/generative-ai`) |
| Logging | Winston + Morgan |

---

## 2. System Architecture

```
┌─────────────────────────────────────────────────────┐
│                     FRONTEND                        │
│         React + Vite (port 5173)                    │
│   Patient | Doctor | Admin Dashboards               │
└──────────────┬──────────────────┬───────────────────┘
               │ REST API          │ REST API
               ▼                   ▼
┌──────────────────┐   ┌──────────────────────────┐
│  Main Backend    │   │   Chatbot Backend         │
│  Express (5000)  │   │   Express (port from env) │
│  Auth, Doctors,  │   │   Google Gemini API       │
│  Patients, etc.  │   └──────────────────────────┘
└──────┬───────────┘
       │
       ▼
┌──────────────────┐     ┌─────────────────┐
│   MongoDB Atlas  │     │   Cloudinary    │
│   (5 collections)│     │ (files, QR, PDF)│
└──────────────────┘     └─────────────────┘
```

---

## 3. Database Schema (Collections)

### Patient
```
name, email, password (bcrypt), age, gender, blood_group,
reports: [{ name, url, uploadedAt }],
isActive, timestamps
```

### Doctor
```
name, email, password (bcrypt), specialization, experience,
hospital, license_id (unique), isVerified (default: false),
isActive,
availability: { days[], timeStart, timeEnd, lunchStart, lunchEnd },
timestamps
```

### Admin
```
email, password (bcrypt), role (admin | super_admin), isActive, timestamps
```

### Appointment
```
doctor (ref: Doctor), patient (ref: Patient),
date, timeSlot,
status (pending | approved | rejected | completed | cancelled),
reason, notes, timestamps
```

### Prescription
```
patient_id (ref: Patient), doctor_id (ref: Doctor),
disease,
medicines: [{ name, dosage, frequency, duration }],
notes,
attachments: [{ name, url }],
date, qrCode (Cloudinary URL), timestamps

Indexes: { patient_id + date }, { doctor_id + date }
```

---

## 4. Complete API Reference

### Auth Routes — `/api/auth`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Register patient |
| POST | `/register-doctor` | Public | Register doctor (unverified by default) |
| POST | `/login` | Public | Login — pass `role` (patient/doctor/admin) in body |
| POST | `/refresh` | Public | Refresh JWT token using refreshToken |
| GET | `/me` | Private | Get current logged-in user |

### Patient Routes — `/api/patients`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/profile` | Patient | Get own profile |
| PUT | `/profile` | Patient | Update profile |
| GET | `/prescriptions` | Patient | Get prescriptions (filters: doctor, date, disease) |
| GET | `/prescriptions/:id` | Patient | Get single prescription |
| POST | `/reports` | Patient | Upload medical report to Cloudinary |
| DELETE | `/reports/:reportId` | Patient | Delete a report |

### Doctor Routes — `/api/doctors`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Public | Get all verified + active doctors |
| GET | `/profile` | Doctor | Get own profile |
| PUT | `/profile` | Doctor | Update profile |
| GET | `/patients` | Doctor | List patients (search, filter=my, pagination) |
| GET | `/patients/:patientId/history` | Doctor | Full prescription history of a patient |
| POST | `/prescriptions` | Doctor | Create prescription + auto QR code |
| GET | `/prescriptions` | Doctor | Get own prescriptions (paginated) |
| PUT | `/prescriptions/:id` | Doctor | Update prescription |
| GET | `/analytics` | Doctor | Stats: total patients, prescriptions this month |

### Appointment Routes — `/api/appointments`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/` | Patient | Book appointment |
| GET | `/doctor` | Doctor | Get all of doctor's appointments |
| GET | `/patient` | Patient | Get all of patient's appointments |
| PUT | `/:id` | Doctor | Update appointment status |
| GET | `/slots/:doctorId` | Private | Get available time slots for a date |
| PUT | `/availability` | Doctor | Update doctor's schedule/availability |

### Admin Routes — `/api/admin`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/users` | Admin | Get all users (filter role, search, paginate) |
| PUT | `/doctors/:id/verify` | Admin | Verify a doctor |
| PUT | `/users/:id/deactivate` | Admin | Deactivate a user |
| PUT | `/users/:id/activate` | Admin | Activate a user |
| GET | `/analytics` | Admin | System-wide statistics |
| GET | `/prescriptions` | Admin | All prescriptions (paginated) |

### Prescription Routes — `/api/prescriptions`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/:id/download` | Patient/Doctor | Download prescription as PDF |

### Chatbot Routes — `/api/chat`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/` | Public | Send message, receive AI medical response |

---

## 5. Authentication & Authorization Flow

1. User logs in → server returns `token` (7 days) + `refreshToken` (30 days)
2. Every protected request sends `Authorization: Bearer <token>` header
3. `protect` middleware verifies JWT, loads user from correct collection using `role` inside token
4. `authorize(...roles)` middleware checks role before allowing route access
5. Token expires → call `/api/auth/refresh` with `refreshToken` → get new token pair
6. Password hashed with bcrypt (salt rounds: 10) via Mongoose `pre('save')` hook

### Doctor Verification Flow

```
Doctor registers → isVerified: false (default)
       ↓
Admin reviews doctor list
       ↓
Admin calls PUT /api/admin/doctors/:id/verify
       ↓
isVerified: true → doctor appears in public listing
```

---

## 6. Key Business Logic

### Slot Generation (`getDoctorSlots`)
- Generates 30-minute slots between doctor's `timeStart` and `timeEnd`
- Skips the lunch break window (`lunchStart` to `lunchEnd`)
- Queries DB for already-booked slots on that date
- Returns only available (unbooked) slots

### Prescription + QR Code
- Doctor creates prescription
- QR code generated with `{ patient_id, doctor_id, disease, date }` as JSON payload
- QR code image uploaded to Cloudinary
- Cloudinary URL saved in the prescription document

### PDF Download
- On-the-fly generation using PDFKit
- Piped directly to Express `res` as a stream
- No temp file saved to disk
- Browser receives it with `Content-Disposition: attachment` header

---

## 7. Frontend Route Structure

| Path | Role | Component |
|---|---|---|
| `/` | Public | Home |
| `/login` | Public | Login (with role selector) |
| `/signup` | Public | Patient registration |
| `/signup-doctor` | Public | Doctor registration |
| `/patient/dashboard` | Patient | PatientDashboard |
| `/patient/prescriptions` | Patient | List prescriptions |
| `/patient/prescriptions/:id` | Patient | Prescription detail |
| `/patient/reports` | Patient | Upload/view reports |
| `/patient/book-appointment` | Patient | Book appointment |
| `/patient/appointments` | Patient | My appointments |
| `/doctor/dashboard` | Doctor | DoctorDashboard |
| `/doctor/patients` | Doctor | Patient list |
| `/doctor/patients/:id/history` | Doctor | Patient history |
| `/doctor/prescriptions/create` | Doctor | Create prescription |
| `/doctor/prescriptions` | Doctor | My prescriptions |
| `/doctor/appointments` | Doctor | Manage appointments |
| `/doctor/analytics` | Doctor | Stats dashboard |
| `/admin/dashboard` | Admin | AdminDashboard |
| `/admin/users` | Admin | User management |
| `/admin/analytics` | Admin | System analytics |

---

## 8. Environment Variables

### `backend/.env`
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
FRONTEND_URL=http://localhost:5173
```

### `chatbot-backend/.env`
```
PORT=5001
GEMINI_API_KEY=your_google_gemini_key
ALLOWED_ORIGINS=http://localhost:5173
NODE_ENV=development
```

### `frontend/.env`
```
VITE_API_URL=http://localhost:5000
VITE_CHATBOT_URL=http://localhost:5001
```

---

## 9. How to Run Locally

Open 3 separate terminals:

**Terminal 1 — Backend**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — Chatbot Backend**
```bash
cd chatbot-backend
npm install
npm run dev
```

**Terminal 3 — Frontend**
```bash
cd frontend
npm install
npm run dev
```

---

## 10. Deployment Guide

| Service | Platform | Notes |
|---|---|---|
| Frontend | Vercel | Set root dir to `frontend`, framework: Vite |
| Backend API | Render | Root dir: `backend`, start: `node server.js` |
| Chatbot Backend | Render | Root dir: `chatbot-backend`, start: `node server.js` |
| Database | MongoDB Atlas | Free tier available |
| Files | Cloudinary | Free tier available |

After deploying, update:
- `FRONTEND_URL` in backend env → Vercel URL
- `VITE_API_URL` in frontend env → Render backend URL
- CORS origin in backend to allow Vercel domain

---

## 11. Interview Questions & Answers

### Architecture & Design

**Q: What is the overall architecture of your project?**

A: It's a MERN stack application with two separate backends — one for the core API (Express on port 5000) and one for the AI chatbot (separate Express server using Google Gemini). The frontend is React + Vite. Files are stored on Cloudinary, database on MongoDB Atlas.

**Q: Why did you separate the chatbot into its own backend?**

A: Separation of concerns. The chatbot is an independent service with its own rate limiting, API key, and scaling needs. It doesn't need database access. This also allows it to be deployed or scaled independently without affecting the main API.

**Q: How does role-based access control work?**

A: The JWT token carries a `role` field (patient/doctor/admin). The `protect` middleware decodes it and loads the correct user model from the database. The `authorize(...roles)` middleware then checks if the user's role is permitted for that specific route.

---

### MongoDB / Mongoose

**Q: Why separate collections for Patient, Doctor, Admin instead of one User collection?**

A: Each role has very different fields — doctors have `specialization`, `license_id`, `availability`; patients have `blood_group`, `reports`. A single collection would have many nullable fields, making schemas messy and queries less efficient. Separate collections keep things clean.

**Q: What are Mongoose indexes and why did you add them on Prescription?**

A: Indexes speed up database queries. `{ patient_id: 1, date: -1 }` means queries filtering by patient and sorting by date (most common — fetching a patient's history) hit an index instead of scanning the entire collection.

**Q: How does `select: false` on the password field work?**

A: It tells Mongoose to exclude that field from all query results by default. To include it (e.g., during login), you explicitly do `.select('+password')`. This prevents password hashes from accidentally leaking in API responses.

**Q: Explain `populate()` with an example from your project.**

A: `populate` replaces a stored ObjectId reference with the actual document data. Example: `Appointment.find(...).populate('patient', 'name email age gender')` replaces the patient ObjectId with the actual patient fields — Mongoose handles the join behind the scenes.

**Q: What is a Mongoose pre-save hook? Where did you use it?**

A: A function that runs before a document is saved. Used here to hash passwords — `patientSchema.pre('save', ...)` checks if password was modified, then bcrypt-hashes it. Also used on the Doctor model to enforce `isVerified: false` on new registrations.

---

### Authentication

**Q: Why use both an access token and a refresh token?**

A: Access tokens are short-lived to limit damage if stolen. Refresh tokens are long-lived but only used to get a new access token. The user doesn't have to re-login frequently, but the main token's exposure window is still limited.

**Q: What happens when a JWT expires?**

A: The `protect` middleware catches the `jwt.verify` error and returns 401. The frontend detects this and calls `/api/auth/refresh` with the refresh token to silently get a new token pair.

**Q: How do you prevent a deactivated user from using a valid token?**

A: Even after JWT verification, `protect` does a DB lookup and checks `user.isActive`. If false, it returns 401. The token alone is not enough — DB state is the source of truth.

**Q: How are passwords stored securely?**

A: Using bcrypt with a salt factor of 10. Passwords are hashed in the Mongoose `pre('save')` hook before being stored. The `matchPassword` method on each model uses `bcrypt.compare` to verify logins.

---

### Express / Node.js

**Q: What is the role of the error handler middleware?**

A: It's a centralized error handler placed last in the middleware chain. Any `next(error)` call from controllers flows here, avoiding repetitive try/catch error response logic in each route handler.

**Q: How does slot booking prevent double booking?**

A: Before creating an appointment, it queries for an existing appointment with the same `doctor`, `date`, and `timeSlot` where status is not `cancelled`. If one exists, it returns a 400 error.

**Q: How is the PDF generated and sent to the client?**

A: PDFKit creates a document in memory and pipes it directly to the Express `res` object as a stream. No file is saved to disk — it streams directly with the `Content-Disposition: attachment` header, triggering a browser download.

**Q: What does `morgan` do?**

A: It's an HTTP request logger middleware. In development mode, it logs every incoming request (method, URL, status code, response time) to the console.

**Q: How does Winston differ from `console.log`?**

A: Winston is a structured logger with log levels (info, warn, error), file transport (writes to `combined.log` and `error.log`), and timestamps. `console.log` is unstructured and doesn't persist logs.

---

### React / Frontend

**Q: How does protected routing work in the frontend?**

A: The `ProtectedRoute` component reads auth state from `AuthContext`. If the user is not authenticated or has the wrong role, it redirects to `/login`. It wraps role-specific `DashboardLayout` components in `App.jsx`.

**Q: How is global auth state managed?**

A: Through React Context API (`AuthContext`). It stores the user object and token, exposes login/logout functions. All components access it via the `useContext` hook.

**Q: Why Vite instead of Create React App?**

A: Vite uses native ES modules for a significantly faster dev server startup and Hot Module Replacement. CRA is largely abandoned by the React team.

**Q: What is React Router v6's nested routing and how did you use it?**

A: Nested routes allow child routes to render inside a parent layout. Here, `/patient`, `/doctor`, and `/admin` are parent routes that render `DashboardLayout`. Child routes like `/patient/dashboard` render inside that layout's `<Outlet />`.

---

### Cloudinary

**Q: How do you upload files to Cloudinary without saving to disk?**

A: Using `multer` with `memoryStorage()` — the file is stored in `req.file.buffer` in memory. A custom `uploadStream` helper wraps Cloudinary's upload stream API to upload directly from the buffer, bypassing any disk writes.

---

### Chatbot

**Q: How does the AI chatbot work?**

A: It uses Google's `@google/generative-ai` SDK with the `gemini-1.5-flash` model. Each message is sent with a system prompt constraining responses to medical topics and reminding the AI to advise seeing a real doctor. It is stateless — no conversation history is maintained between requests.

**Q: What security measures does the chatbot backend have?**

A: Helmet sets secure HTTP headers, CORS whitelists allowed origins, and `express-rate-limit` caps each IP at 100 requests per 15 minutes to prevent abuse and API key exhaustion.

---

### Production Improvement Questions

**Q: How would you improve this project for production?**

Strong answer points:
- Store refresh tokens in DB to allow revocation/logout from all devices
- Add email verification for new account registrations
- Enforce input validation on all routes (express-validator is installed but partial)
- Store tokens in httpOnly cookies instead of localStorage (XSS protection)
- Add Redis for distributed rate limiting and caching
- Add comprehensive test suite (unit + integration tests)
- Use HTTPS everywhere, enforce HSTS headers
- Add doctor notification emails when verified by admin

**Q: What would you change about the architecture?**

Strong answer points:
- Make chatbot conversational by maintaining per-session chat history
- Add WebSocket or SSE for real-time appointment notifications
- Allow variable slot durations per doctor (not fixed 30 mins)
- Separate file upload service for better scalability
- Add API versioning (`/api/v1/...`) for backward compatibility

---

*Generated from codebase analysis — Digital Prescription & Medical Record System*
