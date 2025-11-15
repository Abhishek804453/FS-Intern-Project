# FullStack Intern Coding Challenge - Complete Project

**Tech Stack**  
- **Backend:** ExpressJS + Sequelize (PostgreSQL)  
- **Database:** PostgreSQL  
- **Frontend:** React (Vite) + Material UI  

---

## Table of Contents
1. [Project Overview](#project-overview)  
2. [Features](#features)  
3. [Tech Stack](#tech-stack)  
4. [Setup Instructions](#setup-instructions)  
5. [Seed / Sample Data](#seed--sample-data)  
6. [Environment Variables](#environment-variables)  
7. [Usage / Testing](#usage--testing)  
8. [Screenshots](#screenshots)  
9. [Future Improvements](#future-improvements)  

---

## Project Overview
This is a **full-stack web application** for managing stores and user-submitted ratings.  
Users can rate stores (1–5 stars), and based on their role, access different features:

- **System Administrator**: Add stores/users, view dashboards, apply filters.  
- **Normal User**: Signup/login, view stores, submit/update ratings.  
- **Store Owner**: View ratings for their stores and average ratings.  

Form validations and best practices are implemented for security and usability.

---

## Features
### System Administrator
- Add new stores, normal users, and admin users.  
- Dashboard displays:
  - Total users
  - Total stores
  - Total submitted ratings  
- View stores list with: Name, Email, Address, Rating  
- View normal/admin users list with: Name, Email, Address, Role  
- Apply filters on listings  
- Logout  

### Normal User
- Signup/login  
- Update password  
- View all stores with:
  - Name  
  - Address  
  - Overall Rating  
  - User’s Submitted Rating  
  - Submit or update rating  
- Search stores by Name and Address  
- Logout  

### Store Owner
- Login and update password  
- View users who rated their stores  
- See average rating of their store  
- Logout  

### Form Validations
- Name: 20–60 characters  
- Address: max 400 characters  
- Password: 8–16 characters, at least one uppercase and one special character  
- Email: standard email format  

---

## Tech Stack
- **Backend:** NodeJS, ExpressJS, Sequelize, PostgreSQL  
- **Frontend:** React (Vite), Material UI  
- **Authentication:** JWT  
- **ORM:** Sequelize  

---

## Setup Instructions

### 1) PostgreSQL
1. Install PostgreSQL  
2. Create a database (e.g., `fs_intern_db`)  
3. Create a user with password  
4. Update `backend/.env` with credentials  

### 2) Backend
```bash
cd backend
cp .env.example .env  # Edit credentials & JWT_SECRET
npm install
# Run seed script to create tables and sample data
node seed.js
# Start backend server
npm run dev
