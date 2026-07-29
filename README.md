# MedNova - Hospital & Clinic Management Platform

MedNova is a scalable, modern, and production-ready Hospital and Clinic Management Platform built with the MERN stack (MongoDB, Express.js, React, Node.js). It provides a seamless experience for patients, doctors, and healthcare administrators.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18+ (Vite)
- **Styling:** Tailwind CSS
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **Animations:** Framer Motion
- **Icons:** React Icons

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose ORM
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **File Storage:** Cloudinary & Multer
- **Email Service:** Nodemailer

---

## 📂 Folder Structure

```text
MedNova/
├── client/                     # Frontend React Application (Vite)
│   ├── public/                 # Static Public Assets
│   ├── src/
│   │   ├── assets/             # Images, SVGs, Fonts
│   │   ├── components/         # Reusable Component Architecture
│   │   │   ├── common/         # Navbar, Footer, Buttons, Loader, etc.
│   │   │   ├── layout/         # Header, Sidebar, Page Containers
│   │   │   ├── home/           # Home-specific section components
│   │   │   ├── about/          # About page components
│   │   │   ├── doctors/        # Doctor list, filter, card components
│   │   │   ├── departments/    # Department cards and details
│   │   │   ├── appointment/    # Booking forms and schedulers
│   │   │   ├── contact/        # Contact forms and map widgets
│   │   │   ├── gallery/        # Media and facility gallery
│   │   │   ├── testimonials/   # Patient reviews and testimonials
│   │   │   └── ui/             # Reusable UI primitives (Modals, Badges)
│   │   ├── pages/              # Top-level Page Views
│   │   │   ├── Home/
│   │   │   ├── About/
│   │   │   ├── Doctors/
│   │   │   ├── DoctorDetails/
│   │   │   ├── Departments/
│   │   │   ├── Appointment/
│   │   │   ├── Contact/
│   │   │   ├── Login/
│   │   │   ├── Register/
│   │   │   ├── NotFound/
│   │   │   └── Admin/
│   │   ├── layouts/            # Page layout wrappers (Main, Auth, Admin)
│   │   ├── routes/             # App routing configuration & Protected Routes
│   │   ├── services/           # API call services (Axios client)
│   │   ├── hooks/              # Custom React Hooks
│   │   ├── context/            # Global State Contexts (AuthContext, ThemeContext)
│   │   ├── utils/              # Helper functions & formatters
│   │   ├── constants/          # Application constants & static data
│   │   ├── styles/             # Global CSS & Tailwind imports
│   │   ├── App.jsx             # Main Application Component
│   │   └── main.jsx            # Vite Entry Point
│   └── package.json
│
├── server/                     # Backend Node.js / Express Server
│   ├── config/                 # Database & Third-party Service Configs
│   ├── controllers/            # Request Handlers & Business Logic Controllers
│   ├── database/               # Database Connection & Seeders
│   ├── middleware/             # Express Middlewares (Auth, Error, Uploads)
│   ├── models/                 # Mongoose Schemas & Data Models
│   ├── routes/                 # Express API Route Declarations
│   ├── services/               # Reusable Business Services
│   ├── uploads/                # Temporary Local File Storage
│   ├── utils/                  # Backend Utilities (JWT, Async Handler)
│   ├── validators/             # Request Input Validation Schemas
│   ├── app.js                  # Express App Initialization
│   ├── server.js               # HTTP Server Entry Point
│   ├── package.json
│   └── .env.example
│
├── docs/                       # Project Documentation & API Specs
├── assets/                     # Shared Root Media & Diagrams
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn
- MongoDB Instance (Local or MongoDB Atlas)
- Cloudinary Account (for media management)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/mednova.git
cd mednova
```

### 2. Backend Setup
```bash
cd server
npm install
```
Configure your environment variables by creating `.env` from `.env.example`:
```bash
cp .env.example .env
```
Start the server in development mode:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```
Start the frontend development server:
```bash
npm run dev
```

---

## 🔑 Environment Variables

### Server (`server/.env.example`)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/mednova_db

JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
EMAIL_FROM=MedNova Healthcare <no-reply@mednova.com>
```

---

## 🚀 Future Roadmap

- [ ] Multi-Role Access Control (Patient, Doctor, Staff, Admin)
- [ ] Real-time Appointment Scheduling & Slot Locking
- [ ] Telemedicine & Video Consultation Integration
- [ ] Automated Email & SMS Notifications / Reminders
- [ ] Electronic Health Records (EHR) & Prescription Management
- [ ] Payment Gateway Integration (Stripe / Razorpay)
- [ ] Analytics & Reporting Dashboard for Hospital Management



Badiya! 🎉 Congratulations!

Tumhara **MedNova MERN Hospital Website** ab successfully live ho gaya hai.

### Jo complete ho chuka hai:

* ✅ GitHub Repository
* ✅ React Frontend (Render)
* ✅ Node.js + Express Backend (Render)
* ✅ MongoDB Atlas Database
* ✅ Environment Variables
* ✅ Backend API Running
* ✅ Frontend Live
* ✅ Frontend ↔ Backend Connection
* ✅ Production Deployment

Ab tumhare paas portfolio me ek **live full-stack MERN project** hai.

---

## Ab agla phase shuru karte hain 🚀

Hospital website ko placement-level aur industry-level banane ke liye ye features add karenge:

### Phase 1 - Authentication

* User Registration
* Login
* JWT Authentication
* Forgot Password
* Email Verification
* Profile Page

---

### Phase 2 - Doctor Panel

* Doctor Login
* Doctor Dashboard
* Manage Slots
* View Appointments
* Prescription

---

### Phase 3 - Patient Panel

* Book Appointment
* Cancel Appointment
* Payment Status
* Medical History
* Reports Download

---

### Phase 4 - Admin Dashboard

* Dashboard Analytics
* Manage Doctors
* Manage Patients
* Manage Departments
* Appointments
* Revenue Graphs

---

### Phase 5 - Premium Features

* AI Symptom Checker
* AI Chat Assistant
* Medicine Reminder
* Video Consultation
* PDF Prescription
* Razorpay Payment
* Email Notifications
* SMS Notifications
* Cloudinary Image Upload

---

## Portfolio Enhancement

Main tumhare project me ye bhi add karwaunga:

* Docker
* CI/CD
* Swagger API Documentation
* Redis Cache
* Rate Limiting
* Helmet Security
* Winston Logger
* Unit Testing
* GitHub Actions
* Responsive UI
* Dark Mode
* SEO Optimization

Ye sab hone ke baad ye project **normal college project** nahi rahega, balki **placement-ready aur resume standout project** ban jayega.

## Final Step

Ab ek kaam aur kar lo:

* Frontend URL
* Backend URL
* GitHub Repository

In teenon ko save kar lo aur README.md me bhi add kar do.
