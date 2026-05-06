# Cab Booking Application 🚖

A full-stack Cab Booking web application built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js).
This platform allows users to book cabs online, manage rides, and enables admins/drivers to manage bookings efficiently.

---

## Features

### User Features

* User Registration & Login (JWT Authentication)
* Search available cabs
* Book cab with pickup & drop location
* Ride history
* Payment integration (optional)
* Profile management

### Admin Features

* Admin dashboard
* Manage users
* Manage drivers
* Manage bookings
* Update cab availability

### Driver Features

* Driver login
* Accept/reject ride requests
* Update ride status
* View earnings

---

## Tech Stack

### Frontend (Client)

* React.js
* React Router DOM
* Axios
* Bootstrap / Tailwind CSS
* Context API / Redux

### Backend (Server)

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt.js

---

## Project Structure

```bash
cab-booking/
│
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── server/                 # Node backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
└── README.md
```

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/yourusername/cab-booking.git
cd cab-booking
```

---

## Setup Backend

```bash
cd server
npm install
npm run dev
```

Create `.env` file inside server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

---

## Setup Frontend

```bash
cd client
npm install
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

Backend runs on:

```bash
http://localhost:5000
```

---

## API Endpoints

### Auth Routes

* `POST /api/auth/register`
* `POST /api/auth/login`

### Booking Routes

* `GET /api/bookings`
* `POST /api/bookings/create`
* `PUT /api/bookings/:id`

### Driver Routes

* `GET /api/drivers`
* `POST /api/drivers`

---

## Future Improvements

* Live cab tracking using Google Maps API
* Razorpay/Stripe payment gateway
* Real-time notifications
* Ride cancellation
* Rating & review system

---

## Author

**Nagendra Sharma**
GitHub: https://github.com/Developernagendra

---

## License

This project is open source and available under the MIT License.
