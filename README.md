# 🍽️ FoodBridge — Food Donation Platform (MERN Stack)

FoodBridge is a full-stack MERN application built to reduce food waste and make food distribution easier. The platform allows people to donate surplus food and enables receivers to find and accept available donations in their area.

The goal of this project is to create a simple and scalable system that connects donors and receivers while maintaining transparency, accessibility, and ease of use.

---

# 🚀 Project Overview

FoodBridge helps solve a real-world problem:

* Restaurants and individuals often have extra food.
* Many people and organizations still face food shortages.
* FoodBridge creates a bridge between food donors and receivers.

Users can upload food details, attach images, manage donations, and accept available food directly from the platform.

---

# ✨ Features

### Authentication & Authorization

* User Registration
* Secure Login System
* JWT Authentication
* Password Hashing using bcryptjs
* Protected Routes
* Role-based Access Control

### Donation Management

* Create Food Donations
* Upload Real Food Images
* View All Available Donations
* Accept Food Donations
* Track My Donations
* Track Received Donations

### User Experience

* Responsive UI
* Dynamic Data Rendering
* Real-time Updates
* Clean Dashboard Experience

---

# 🏗️ System Workflow

User Registration

↓

Login

↓

Authentication using JWT

↓

Create Donation

↓

Upload Food Image

↓

Store Data in MongoDB

↓

Display Donations

↓

Receiver Accepts Donation

↓

Donation Status Updated

---

# 🛠️ Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS

## Backend

* Node.js
* Express.js

## Database

* MongoDB
* Mongoose

## Authentication

* JWT
* bcryptjs

## File Upload

* Multer



# ▶️ Run Project

Start backend:

```bash
npm run dev
```

Start frontend:

```bash
npm run dev
```

Frontend:

```plaintext
http://localhost:5173
```

Backend:

```plaintext
http://localhost:5000
```

---

# 🔐 Environment Variables

Create `.env` inside backend:

```env
PORT=
MONGO_URI=
JWT_SECRET=
```

# 🌍 Future Improvements

* Live Notifications
* Location-based Donations
* Chat System
* Admin Analytics Dashboard
* Email Notifications
* Maps Integration
* AI-based Donation Recommendations

---

Built to solve a real-world problem using the MERN stack.
