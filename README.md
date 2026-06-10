# HeatMap Backend

Backend API for **HeatMap**, a full-stack consistency tracking platform inspired by GitHub and LeetCode contribution graphs.

The backend handles authentication, activity tracking, streak calculations, and provides APIs that power the HeatMap frontend dashboard.

---

## 🚀 Features

* 🔐 JWT Authentication
* 👤 User Registration & Login
* 📅 Daily Activity Logging
* 🔥 Current Streak Calculation
* 📈 Maximum Streak Calculation
* 📊 Submission Statistics API
* 🗄️ MongoDB Database Integration
* 🌐 RESTful API Architecture
* 🛡️ Protected Routes & Middleware

---

## 🏗️ Architecture

The backend follows a modular architecture with separate layers for:

* Routes
* Controllers
* Models
* Middleware
* Configuration

This keeps the codebase scalable and easy to maintain.

---

## 🛠️ Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Tokens)
* bcryptjs

### Deployment

* Render

---

## 📂 Project Structure

```text
Backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── submissionController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Submission.js
│
├── routes/
│   ├── authRoutes.js
│   └── submissionRoutes.js
│
├── server.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yash-crypto-b/Heatmap-backend.git

cd Heatmap-backend
```

### Install Dependencies

```bash
npm install
```

---

## ▶️ Running the Server

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

---

## 📡 API Endpoints

### Authentication

#### Register User

```http
POST /api/auth/register
```

#### Login User

```http
POST /api/auth/login
```

---

### Activity Tracking

#### Log Daily Activity

```http
POST /api/submissions/log
```

Requires Authentication Header:

```http
Authorization: Bearer <token>
```

---

#### Get User Dashboard Data

```http
GET /api/submissions
```

Returns:

* User activity history
* Total submissions
* Active days
* Current streak
* Maximum streak

---

## 🔐 Authentication Flow

1. User registers an account
2. Password is hashed using bcrypt
3. JWT token is generated
4. Token is returned to frontend
5. Protected routes verify token using middleware
6. Authenticated users can log activity and access dashboard data

---

## 📊 Core Functionality

### Daily Activity Tracking

Users can record daily coding activity through the frontend dashboard.

### HeatMap Data Generation

The backend stores activity dates and returns formatted submission data that can be visualized using GitHub-style contribution graphs.

### Streak Calculation

The system automatically calculates:

* Current Streak
* Longest Streak
* Active Days
* Total Submissions

---

## 🌍 Deployment

Backend is deployed on:

* Render

Frontend is deployed on:

* Vercel

---

## 💡 Challenges Faced

During development several real-world backend challenges were solved:

* JWT authentication implementation
* MongoDB schema design
* Protected route middleware
* User session management
* Activity aggregation and streak calculations
* API integration with the frontend
* Production deployment and debugging

These challenges provided hands-on experience with building and deploying scalable backend systems.

---

## 🎯 Why HeatMap?

Most learning platforms focus on outcomes.

HeatMap focuses on consistency.

The goal is to encourage users to build habits by making progress visible through activity tracking and streak visualization.

Inspired by GitHub and LeetCode contribution graphs, HeatMap transforms daily effort into measurable progress.

---

## 👨‍💻 Author

### Yash Vardhan Singh

Full Stack Developer passionate about building products that solve real-world problems and help users stay consistent in their learning journey.

---

## ⭐ Support

If you found this project useful:

* ⭐ Star the repository
* 🍴 Fork the project
* 🚀 Build something awesome with it

---

> Consistency compounds. Small actions repeated daily create extraordinary results. 🔥
