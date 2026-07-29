# 🏨 Paradise Hotel - Hotel Booking & Management System

A full-stack MERN application built with React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB. **Paradise Hotel** provides a seamless booking experience for guests and an intuitive management workflow for hotel administrators.

🌐 **Live Demo:** [paradisehotelfrontend.netlify.app](https://paradisehotelfrontend.netlify.app/)

---

## ✨ Features

### 👤 User / Guest Features
* **Room Search & Filtering:** Filter available rooms by category, price, capacity, and amenities.
* **Seamless Booking:** Reserve rooms with instant price calculations and date selection.
* **User Authentication:** Secure signup/login using JWT authentication.
* **Booking History:** View and manage past and upcoming reservations.

### 🔑 Admin / Management Features
* **Dashboard Overview:** Monitor key booking metrics, total revenue, and current room availability.
* **Room Management:** Add, update, or remove rooms with customized pricing and details.
* **Reservation Control:** View, confirm, or cancel guest bookings.

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Deployment:** Netlify (Frontend), Render / Vercel (Backend API)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v18+) and npm installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/darshiB27/Paradise_Hotel.git
   cd Paradise_Hotel
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your configuration details:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```

---

## 📂 Project Structure

```text
Paradise_Hotel/
├── src/               # React + TypeScript source files
├── index.html         # Vite entry HTML
├── package.json       # Dependencies and scripts
├── tailwind.config.js # Tailwind CSS configuration
├── tsconfig.json      # TypeScript configuration
└── vite.config.ts     # Vite bundler configuration
```

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository, create a new feature branch, and open a pull request.

---

## 📝 License

This project is licensed under the MIT License.
