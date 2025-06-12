# 🍽️ ShareMeal - Community Food Sharing & Surplus Reduction Platform

**Live Site:** [https://your-live-link.com](https://your-live-link.com)  
**Server Repo:** [https://github.com/your-username/sharemeal-server](https://github.com/your-username/sharemeal-server)  
**Client Repo:** [https://github.com/your-username/sharemeal-client](https://github.com/your-username/sharemeal-client)

---

## 📌 Project Purpose

**ShareMeal** is a full-stack MERN web application that allows users to **share surplus food**, request food, and help reduce food waste in the community. The platform is secure, user-friendly, and mobile-responsive with robust features such as JWT-based authentication, role-based access control, search, sorting, and CRUD functionality.

---

## 🚀 Features

- 🔐 Firebase Authentication (Email/Password + Google)
- 🧾 Add, Update, Delete Food (CRUD)
- 🛒 Request Available Foods
- 🔎 Search Foods by Name
- ⏳ Sort Foods by Expiry Date
- 🛠️ Manage Own Added Foods
- 📨 View All Requested Foods
- 🧠 JWT Authentication for Private Routes
- 📱 Fully Responsive (Mobile, Tablet, Desktop)
- 🌈 Clean and Modern UI with Tailwind CSS + DaisyUI
- 📦 State & Data Management with TanStack Query
- 🎨 Animation using Framer Motion
- ⚙️ Toggle Layout: 3-column → 2-column in Available Foods
- 🔁 Toast Notification for UX
- ☁️ Environment Variables to Protect API Keys

---

## 🛠️ Technologies Used

### Frontend
- React
- Vite
- React Router DOM
- Firebase Auth
- Tailwind CSS
- DaisyUI
- Axios + Axios Secure Custom Hook
- TanStack React Query
- React Hook Form
- Framer Motion
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JSON Web Token (JWT)
- CORS, dotenv, cookie-parser

---

## 📁 Folder Structure

### 🔹 Client (`sharemeal-client/`)

sharemeal-client/
├── public/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── PrivateRoute.jsx
│ ├── pages/
│ │ ├── Home/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ ├── AddFood.jsx
│ │ ├── AvailableFoods.jsx
│ │ ├── ManageFoods.jsx
│ │ ├── MyRequests.jsx
│ │ └── FoodDetails.jsx
│ ├── hooks/
│ │ └── useAxiosSecure.js
│ ├── context/
│ │ └── AuthContext.jsx
│ ├── router/
│ │ └── routes.jsx
│ ├── main.jsx
│ └── index.css
├── .env
└── README.md



