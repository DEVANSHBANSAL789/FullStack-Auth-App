# 🔐 AuthPortal — Full-Stack Authentication App

A full-stack authentication application built with **React**, **Node.js**, **Express**, and **MongoDB**. Features JWT-based authentication, protected routes, a user dashboard, and a clean dark-mode UI.

---

## 🚀 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, React Router v6, Axios    |
| Build Tool | Vite                                |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB Atlas + Mongoose            |
| Auth       | JWT (JSON Web Tokens) + bcryptjs    |
| Styling    | Vanilla CSS (dark glassmorphism UI) |

---

## 📁 Project Structure

```
fullstack-auth-app/
├── client/                         # React frontend (Vite)
│   ├── index.html
│   ├── vite.config.js              # Dev server + proxy config
│   ├── package.json
│   └── src/
│       ├── main.jsx                # React entry point
│       ├── index.css               # Global styles & design tokens
│       ├── App.jsx                 # Routing with auth guards
│       ├── pages/
│       │   ├── AuthPage.jsx        # Login + Register forms
│       │   └── DashboardPage.jsx   # Protected user dashboard
│       ├── components/
│       │   └── ProtectedRoute.jsx  # Route guard wrapper
│       └── services/
│           └── authService.js      # API calls + localStorage token logic
│
└── server/                         # Node.js + Express backend
    ├── index.js                    # App entry point + DB connection
    ├── .env                        # Environment variables (not in git)
    ├── .env.example                # Template for required env vars
    ├── package.json
    ├── routes/
    │   └── authRoutes.js           # Route definitions
    ├── controllers/
    │   └── authController.js       # Register / Login / GetMe logic
    ├── models/
    │   └── User.js                 # Mongoose schema + bcrypt hooks
    └── middleware/
        └── authMiddleware.js       # JWT verification middleware
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free tier works)

---

### 1. Clone the Repository

```bash
git clone https://github.com/DEVANSHBANSAL789/FullStack-Auth-App.git

cd fullstack-auth-app
```

---

### 2. Setup the Backend (Server)

```bash
cd server
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Open `server/.env` and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/fullstack_auth
JWT_SECRET=your_long_random_secret_here
JWT_EXPIRES_IN=7d
```

Start the backend dev server:

```bash
npm run dev
```

Server runs at → `http://localhost:5000`

---

### 3. Setup the Frontend (Client)

```bash
cd ../client
npm install
npm run dev
```

Client runs at → `http://localhost:3002`

> The Vite dev server automatically proxies all `/api` requests to `http://localhost:5000` — no CORS issues during development.

---

## 🔑 Environment Variables

| Variable        | Description                          | Example                          |
|-----------------|--------------------------------------|----------------------------------|
| `PORT`          | Express server port                  | `5000`                           |
| `MONGODB_URI`   | MongoDB Atlas connection string      | `mongodb+srv://user:pass@...`    |
| `JWT_SECRET`    | Secret key for signing JWT tokens    | `a-long-random-string`           |
| `JWT_EXPIRES_IN`| Token validity duration              | `7d`                             |

> ⚠️ **Never commit your `.env` file.** It is listed in `.gitignore`.

---

## 📡 API Endpoints

| Method | Endpoint              | Auth Required | Description             |
|--------|-----------------------|---------------|-------------------------|
| POST   | `/api/auth/register`  | ❌ No          | Register a new user     |
| POST   | `/api/auth/login`     | ❌ No          | Login with email/password|
| GET    | `/api/auth/me`        | ✅ Yes (JWT)   | Get current user info   |
| GET    | `/api/health`         | ❌ No          | Server health check     |

### Register Request Body
```json
{
  "name": "John Doe",
  "dateOfBirth": "2000-01-15",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Login Request Body
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

### Protected Route Header
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Auth Flow

```
REGISTER
  Fill form → POST /api/auth/register
  → Server validates fields
  → Checks email uniqueness
  → Hashes password with bcrypt (12 rounds)
  → Saves user to MongoDB
  → Returns JWT token + user object
  → Frontend stores token in localStorage
  → Redirects to /dashboard

LOGIN
  Fill form → POST /api/auth/login
  → Server finds user by email
  → Compares password with bcrypt hash
  → Returns JWT token on success
  → Frontend stores token → redirects to /dashboard

PROTECTED ROUTES
  → ProtectedRoute component checks isAuthenticated()
  → Decodes JWT payload, verifies expiry (client-side)
  → If invalid/expired → redirect to /
  → If valid → render protected page

LOGOUT
  → Clears token + user from localStorage
  → Redirects to /
```

---

## 🛡️ Security Features

- **bcrypt hashing** — passwords hashed with salt (12 rounds) before storage
- **JWT stateless auth** — no server-side sessions needed
- **Password never returned** — `toJSON()` override strips password from all API responses
- **Email uniqueness** — enforced at both schema and controller level
- **Generic error messages** — "Invalid email or password" prevents user enumeration
- **Token expiry check** — client decodes JWT `exp` field and auto-clears expired tokens

---

## 🖥️ Pages

| Route        | Access     | Description                          |
|--------------|------------|--------------------------------------|
| `/`          | Public     | Login / Register page                |
| `/dashboard` | Protected  | User management dashboard with stats |

---

## 📦 Scripts

### Server
| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start with nodemon (hot reload) |
| `npm start`     | Start without hot reload  |

### Client
| Command          | Description                  |
|------------------|------------------------------|
| `npm run dev`    | Start Vite dev server        |
| `npm run build`  | Build for production         |
| `npm run preview`| Preview production build     |

---

## 📸 Screenshots

### Login Page
![Login Page](assets/Login.png)

### Registration Page
![Registration Page](assets/Registration.png)

### Dashboard Page
![Dashboard Page](assets/Dashboard.png)

### LocalStorage / User Data
![LocalStorage Page](assets/LocalStorage.png)
---

## 📄 License

MIT License — feel free to use this project as a learning resource or starter template.
