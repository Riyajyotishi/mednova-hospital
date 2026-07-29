# MedNova Backend API Server

Production-ready Node.js + Express + MongoDB RESTful API backend for the MedNova Hospital & Clinic Management Platform.

---

## 🏗️ Architecture & Folder Structure

```text
src/
├── config/             # DB, Cloudinary & Nodemailer configurations
├── controllers/        # Express Request Handlers & Business Controllers
├── middleware/         # Auth (JWT/Cookie/RBAC), Error, Uploads & Validation
├── models/             # Mongoose Data Models & Schemas (Admin, Doctor, Patient, etc.)
├── routes/             # Modular Express API Routers (/api/v1)
├── services/           # Reusable Business Services (Email, File Uploads, Auth)
├── validators/         # Express Validator input verification rules
├── utils/              # Custom ApiError, ApiResponse, AsyncHandler, JWT Token & Seeders
├── uploads/            # Local image & file upload storage
├── app.js              # Express Application Initialization & Middlewares
└── server.js           # Server Entry Point & Process Exception Handlers
```

---

## ⚡ Key Features

- **Authentication & Authorization:** JWT Authentication with HTTP-Only Cookie + Bearer token support.
- **Role-Based Access Control (RBAC):** Dynamic authorization for `Admin`, `Doctor`, and `Patient` roles.
- **Password Security:** Salted `bcryptjs` password hashing with Mongoose hooks and schema selection protection.
- **File Uploads:** Multer with Cloudinary integration & fallback to local server static storage.
- **Transactional Emails:** Nodemailer integration with HTML templates for registrations, appointments, and contact replies.
- **Error Handling:** Centralized Express Error Handler, custom `ApiError`, `ApiResponse` wrappers, and Mongoose error mappers.
- **Input Validation:** Declarative `express-validator` rules for all endpoints.
- **Logging & CORS:** Morgan HTTP request logger & configurable cross-origin resource sharing.
- **API Versioning:** Clean `/api/v1` route namespace.

---

## 🔑 Environment Variables (`.env`)

Copy `.env.example` to `.env` in the server root folder:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/mednova_db

JWT_SECRET=mednova_super_secret_jwt_key_2026_production_ready
JWT_EXPIRES_IN=7d
COOKIE_EXPIRES_DAYS=7

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
EMAIL_FROM="MedNova Healthcare" <no-reply@mednova.com>
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Seed Initial Database Data
Populates sample Admin, Doctor, Patient, Department, Blog, and Appointment records:
```bash
npm run seed
```

### 3. Run Development Server
```bash
npm run dev
```
The server will run at `http://localhost:5000` with API versioning at `http://localhost:5000/api/v1`.

---

## 📡 API Endpoints Overview (/api/v1)

### 🔐 Authentication (`/api/v1/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/register` | Public | Register new patient account |
| `POST` | `/login` | Public | Login for Patient, Doctor, or Admin |
| `POST` | `/logout` | Private | Logout and clear auth cookie |
| `GET` | `/me` | Private | Get current authenticated user profile |
| `PUT` | `/update-profile` | Private | Update current user profile |
| `PUT` | `/update-password` | Private | Update password |

### 👨‍💼 Admin Management (`/api/v1/admins`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/dashboard-stats` | Admin | Aggregate dashboard metrics |
| `GET` | `/` | Admin | List all admins |
| `POST` | `/` | Admin | Create a new admin account |
| `GET` | `/:id` | Admin | Get admin details |
| `PUT` | `/:id` | Admin | Update admin details |
| `DELETE` | `/:id` | Admin | Delete admin account |

### 🩺 Doctor Management (`/api/v1/doctors`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/` | Public | List doctors (supports `search`, `department`, `page`, `limit`) |
| `GET` | `/featured` | Public | List featured top-rated doctors |
| `GET` | `/:id` | Public | Get single doctor profile |
| `POST` | `/` | Admin | Create doctor profile with image upload |
| `PUT` | `/:id` | Admin/Doctor | Update doctor profile |
| `DELETE` | `/:id` | Admin | Delete doctor profile |

### 🧑‍🦽 Patient Management (`/api/v1/patients`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/` | Admin/Doctor | List patients (supports `search`, `page`, `limit`) |
| `GET` | `/:id` | Admin/Doctor/Patient | Get patient record |
| `POST` | `/` | Admin | Create patient record |
| `PUT` | `/:id` | Admin/Patient | Update patient record |
| `DELETE` | `/:id` | Admin | Delete patient record |

### 🏥 Departments (`/api/v1/departments`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/` | Public | List all active departments |
| `GET` | `/:id` | Public | Get department details and doctors list |
| `POST` | `/` | Admin | Create department |
| `PUT` | `/:id` | Admin | Update department |
| `DELETE` | `/:id` | Admin | Delete department |

### 📅 Appointments (`/api/v1/appointments`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/` | Patient/Admin | Schedule a new appointment |
| `GET` | `/` | Private | List appointments (Filtered by role) |
| `GET` | `/:id` | Private | Get appointment details |
| `PATCH` | `/:id/status` | Admin/Doctor | Update appointment & payment status |
| `PUT` | `/:id` | Admin/Patient | Update appointment details |
| `DELETE` | `/:id` | Admin/Patient | Cancel or delete appointment |

### 📰 Health Blogs (`/api/v1/blogs`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/` | Public | List blogs (supports `category`, `search`, `tag`, `page`) |
| `GET` | `/slug/:slug` | Public | Get blog by slug |
| `GET` | `/:id` | Public | Get blog by ID |
| `POST` | `/` | Admin/Doctor | Create blog post |
| `PUT` | `/:id` | Admin/Doctor | Update blog post |
| `DELETE` | `/:id` | Admin | Delete blog post |

### ✉️ Contact Inquiries (`/api/v1/contacts`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/` | Public | Submit contact form |
| `GET` | `/` | Admin | List contact inquiries |
| `GET` | `/:id` | Admin | Read contact message |
| `PATCH` | `/:id/reply` | Admin | Send email reply to inquiry |
| `DELETE` | `/:id` | Admin | Delete contact message |

### 📧 Newsletter (`/api/v1/newsletters`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/subscribe` | Public | Subscribe email to newsletter |
| `POST` | `/unsubscribe` | Public | Unsubscribe email |
| `GET` | `/` | Admin | List newsletter subscribers |
| `DELETE` | `/:id` | Admin | Delete subscriber |

---

## 🔑 Default Seed Credentials (`npm run seed`)

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@mednova.com` | `adminpassword123` |
| **Doctor** | `sarah.jenkins@mednova.com` | `doctorpassword123` |
| **Patient** | `john.doe@example.com` | `patientpassword123` |
