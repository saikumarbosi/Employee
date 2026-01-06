# Employee Dashboard (MERN Stack)

A full-stack Employee Management web application built using the **MERN stack**.  
This application allows users to manage employee records with features like add, edit, delete, activate/deactivate employees, upload profile images, and authentication.

---

## Features

- User Authentication (Login / Logout)
- Add New Employee
- Edit Employee Details
- Delete Employee
- Upload Employee Profile Image
- Active / Inactive Employee Toggle
- Total Active Employees Count
- Searchable Indian States Dropdown
- Form Validation (All fields required)
- Print Employee Details
- Responsive UI using Tailwind CSS

---

## Tech Stack

### Frontend
- React.js (Vite)
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Atlas / Local)
- Mongoose
- Multer (Image Upload)
- JWT Authentication
- dotenv

---

## Project Structure


employee-dashboard/
│
├── client/ # React frontend
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── services/
│ │ └── App.jsx
│
├── server/ # Node backend
│ ├── models/
│ ├── routes/
│ ├── controllers/
│ ├── uploads/
│ └── server.js
│
└── README.md

## ⚙️ Setup Instructions

### Clone the Repository

```bash
git clone <repository-url> //both backend and frontend//
# Frontend Setup
cd employee-dashboard/client
=> npm install
=> npm run dev

# Backend Setup
cd employee-dashboard/server
=> npm install
=> npm run dev"# Employee" 
