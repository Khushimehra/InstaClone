# 📸 InstaClone

## 👩‍💻 Author

**Khushi Mehra**
B.Tech – Computer Science & Engineering
Final Year Student

---

## 📌 Project Description

**InstaClone** is a full-stack social media web application built using the **MERN stack**.
The application allows users to register, log in, create posts, like and comment on posts, follow or unfollow users, and view their feed and profile.

This project focuses on implementing **real authentication, REST APIs, and reusable frontend components**.

---

## 🚀 Features

* User Registration & Login
* JWT Authentication
* Create posts using image URL and caption
* View feed posts
* Like / Unlike posts
* Comment on posts
* Follow / Unfollow users
* User profile with posts, followers, and following
* Logout functionality

---

## 🧠 Technologies Used

### Frontend

* React
* React Router
* Tailwind CSS
* shadcn/ui
* React Icons

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* bcryptjs

---

## 🗂️ Project Structure

```
InstaClone/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── lib/
│   └── src/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## ▶️ How to Run the Project

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/instaclone.git
cd instaclone
```

---

### 2️⃣ Run Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:
👉 `http://localhost:5000`

---

### 3️⃣ Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
👉 `http://localhost:5173`

---

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token is stored in `localStorage`
3. Token is sent in request headers for protected APIs
4. Backend validates the token before processing requests
