# 📦 Order Management App

A sleek, full-stack solution for managing product orders in real-time. Built with a modern tech stack to bridge the gap between customers and administrators.



## 🚀 Live Demo

* **Frontend UI:** (https://order-management-website-ivory.vercel.app)

* **Backend API:** (https://order-management-backend-amqn.onrender.com)


## ✨ Features

### 👤 User Side
* **Place Orders:** Seamlessly browse products and submit orders.
* **Order Tracking:** Stay updated! Track your package status using your unique **Order ID**.

### 🛠️ Admin Side
* **Global Overview:** Access a comprehensive dashboard of all customer orders.
* **Status Management:** Update order fulfillment by marking them as **Delivered** ✅.

---

## 🛠️ Tech Stack


**Frontend** | React.js, Axios |
**Backend** | Node.js, Express |
 **Database** | SQLite |
 **Hosting** | Vercel (Frontend), Render(Backend)



## 📂 Folder Structure

```text
order-management-app/
│
├─ 📂 backend/            # Node.js + Express backend
│  ├─ server.js           # Main API entry point
│  ├─ db.js               # SQLite database setup
│  └─ package.json        
│
├─ 📂 frontend/           # React frontend
│  ├─ 📂 src/
│  │  ├─ api.js           # Axios instance configuration
│  │  └─ 📂 components/   # UI Components (OrderForm, AdminOrders, TrackerOrder)
│  └─ package.json
│
└─ 📄 README.md

🚀 Getting Started:::
1️⃣ Backend Setup
        # Navigate to directory
        cd backend

    # Install dependencies
    npm install

    # Start the engine
    node server.js
    💡 Server typically runs on http://localhost:5000
2️⃣ Frontend Setup:
    # Navigate to directory
    cd frontend

    # Install dependencies
    npm install

    # Launch the app
    npm start
    💡 Frontend typically runs on http://localhost:3000
⚙️ Configuration:
Ensure your frontend knows where to talk to the backend. Update frontend/src/api.js:
import axios from "axios";

export default axios.create({
  // Switch to your Render URL when deploying!
  baseURL: "http://localhost:5000" 
});

🗄️ Database Schema:::
The app uses SQLite for lightweight, reliable data storage:

products: Contains available inventory.

orders: Tracks user details, timestamps, and delivery status.

👨‍💻 Author
Saikumar Pillalamarri 👑👑
Full Stack Developer