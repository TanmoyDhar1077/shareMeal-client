# 🍽️ ShareMeal - Community Food Sharing & Surplus Reduction Platform

**Live Site:** [https://sharemeal-tanmoy.netlify.app/](https://sharemeal-tanmoy.netlify.app/)  
**Client Repository:** [GitHub - Client](https://github.com/Programming-Hero-Web-Course4/b11a11-client-side-TanmoyDhar1077)  
**Server Repository:** [GitHub - Server](https://github.com/Programming-Hero-Web-Course4/b11a11-server-side-TanmoyDhar1077)

---

## 📌 Project Overview

**ShareMeal** is a full-stack MERN (MongoDB, Express.js, React, Node.js) application designed to promote **community-driven food sharing** and reduce food waste. Users can add surplus food, browse available meals, request items, and manage their contributions through a secure and modern interface.

---

## 🚀 Key Features

- 🔐 **Authentication:**
  - Firebase Authentication using Email/Password and Google Sign-In.
  - JWT-based secured backend API.

- 🧾 **Food Management (CRUD):**
  - Add, update, and delete shared food items.
  - View and manage personal shared foods.

- 🛒 **Food Requests:**
  - Users can request food items from the "Available Foods" section.
  - Once a food is requested, it is **no longer visible** in the available list.

- 🔎 **Search and Sorting:**
  - Search foods by name.
  - Sort available foods by expiry date.

- 🧠 **Role-based UI in Navbar:**
  - Navbar shows only **Home** and **Available Foods** for guests (not logged in).
  - Logged-in users see additional routes: Add Food, Manage My Foods, My Requests, and more.

- ⚙️ **Additional Functionalities:**
  - Toggle layout (2-column or 3-column) in Available Foods section.
  - Toast notifications for user feedback.
  - Responsive and mobile-first design.
  - Animated UI using Framer Motion.

---

## 🛠️ Tech Stack

### Frontend
- React + Vite
- React Router DOM
- Firebase Authentication
- Tailwind CSS + DaisyUI
- Axios with JWT-secured custom instance
- TanStack React Query
- React Hook Form
- Framer Motion
- SweetAlert2
- Lottie Animations
- Preline UI Elements

### Backend
- Node.js + Express.js
- MongoDB 
- Firebase Admin SDK
- JSON Web Token (JWT)
- CORS
- Dotenv

---

## 🧪 Project Structure

### 📁 `sharemeal-client/`

```
sharemeal-client/
├── public/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ └── PrivateRoute.jsx
| | └── Spinner.jsx
│ | └── Footer.jsx
| | └── FoodCard.jsx
│ ├── context/
│ │ └── AuthContext.jsx
| ├── firebase/
| │ └── firebase.config.js
│ ├── hooks/
│ │ └── useAxiosSecure.js
│ │ └── useTitle.js
│ ├── layouts/
│ │ └── MainLayout.jsx
│ ├── pages/
│ │ ├── Home.jsx
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ ├── AddFood.jsx
│ │ ├── FoodDetails.jsx
│ │ ├── AvailableFoods.jsx
│ │ ├── MyManagedFoods.jsx
│ │ ├── MyFoodRequests.jsx
│ │ ├── ErrorPage.jsx
│ │ └── FoodDetails.jsx
│ ├── providers/
│ │ └── AuthProvider.jsx
│ ├── router/
│ │ └── routes.jsx
| ├── main.jsx
| └── main.css
├── index.html
├── .gitignore
├── .env.local
├── README.md
├── package-lock.json
├── package.json
├── vite.config.js
├── tailwind.config.js
└── eslint.config.js

```
---

## 🙋‍♂️ Author

- **👨‍💻 Tanmoy Dhar Ripon**
- **Frontend & Full Stack Developer**
- **📧 Email: tanmoydhar1077@gmail.com**
- **🌐 Portfolio: [Tanmoy Dhar Riopn](https://tanmoy-dhar-ripon.netlify.app)**
- **🔗 GitHub: [@TanmoyDhar1077](https://github.com/TanmoyDhar1077)**

---

## 📝 License

- This project is for learning and education purposes.
