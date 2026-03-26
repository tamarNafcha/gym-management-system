# 🏋️ Gym Management System

## Project Description
A backend system for managing a gym, including users, roles, and classes.

The system supports:
- User registration and authentication
- Role-based access control (trainers / members)
- Class management (CRUD operations)
- Filtering and viewing classes
- Server-side rendering using EJS

>  Developed as part of a Node.js course project

---

## Technologies
- Node.js
- Express
- MongoDB (Mongoose)
- EJS
- JWT Authentication
- bcrypt (password hashing)
- dotenv

---

## Architecture
The project follows the **MVC pattern**:

- Models – MongoDB schemas
- Views – EJS templates
- Controllers – business logic
- Routes – API endpoints
- Middleware – validation and authentication

---

## Authentication & Authorization
- User registration and login
- Passwords encrypted using bcrypt
- JWT-based authentication
- Role-based permissions:
  - Trainers can manage classes (create/update/delete)
  - Members can view and filter classes

---

## Features

### Users
- Register / Login
- Role management

### Classes
- Get all classes
- Get class by ID
- Create class
- Update class
- Delete class

### Additional
- Filtering classes
- Middleware for checking resource existence
- Centralized error handling (400, 401, 403, 404, 500)

---

## How to Run the Project

### 1. Install dependencies

npm install


### 2. Create `.env` file

PORT=5000
MONGO_URI=mongodb://localhost:27017/gymDB
JWT_SECRET=your_secret_key


### 3. Run the server

npm start


---

## Project Structure

- models/
- controllers/
- routes/
- views/
- middleware/
- config/
- app.js

---

## 📌 Notes
- The project implements full CRUD operations
- Uses reusable middleware for validation
- Follows clean and readable code practices
  
