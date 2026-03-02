# Tamoor Graphics and Job Center

A modern, professional Job Portal to browse and apply for the latest Government and Private jobs in Pakistan. Built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS.

## Features
- **Public**: Browse latest jobs, search by title, filter by categories (FPSC, PPSC, Police, Army, Private).
- **Users**: Register/Login, save profile (CNIC, Address, Education, CV Link), use **Smart Apply** to automatically submit applications.
- **Admin**: Dedicated Dashboard to post new jobs, delete jobs, and view all applicants with their contact details.

## Project Structure
- `/frontend`: React.js + Tailwind CSS application (Vite).
- `/backend`: Node.js + Express.js API + MongoDB Database.

## Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/try/download/community) installed and running on your system.

### 1. Setup Backend
1. Open a terminal and CD into the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure MongoDB is running locally (or update the `MONGO_URI` in `backend/.env`).
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will start on `http://localhost:5000`*

### 2. Setup Frontend
1. Open a new terminal and CD into the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
   *The app will start on `http://localhost:5173`*

### 3. Usage
- Go to the frontend URL to view the site.
- Create an account using the "Sign Up" page.
- *Bonus*: To test the Admin features, you need an Admin account. Currently, accounts default to `user`. You can manually change your user document's `role` field to `admin` in your MongoDB database using MongoDB Compass to gain access to the Admin Dashboard.
