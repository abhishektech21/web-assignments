# Restaurant Table Reservation System

A Full-Stack MERN application for managing restaurant table reservations with user authentication.

## Project Overview

**Type:** Full-Stack MERN Application (Structured Enquiry)  
**Technologies:** MongoDB Atlas, Express.js, React, Node.js  
**Demo:** Localhost only (npm start)  
**Suitable for:** College evaluation and learning

---

## Features

### 🔐 Authentication

- User signup (email + password)
- User login
- Session management
- Simple and beginner-friendly

### 📅 Reservation Management

- **Create** new reservations
- **View** all reservations in a table
- **Edit** existing reservations
- **Delete** reservations
- Input validation
- Date and time selection

### 💾 Database

- MongoDB Atlas for data storage
- User collection for authentication
- Reservation collection for CRUD operations

---

## Project Structure

```
MERN App/
├── backend/
│   ├── server.js          # Main backend server with all APIs
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
│
├── frontend/
│   ├── public/
│   │   └── index.html    # HTML entry point
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── ReservationForm.js
│   │   │   └── ReservationList.js
│   │   ├── pages/        # Page components
│   │   │   ├── LoginPage.js
│   │   │   ├── SignupPage.js
│   │   │   └── ReservationPage.js
│   │   ├── styles/       # CSS files
│   │   │   ├── Auth.css
│   │   │   ├── ReservationForm.css
│   │   │   ├── ReservationList.css
│   │   │   └── Reservation.css
│   │   ├── App.js        # Main app component
│   │   ├── App.css       # App styles
│   │   ├── index.js      # React entry point
│   │   └── index.css     # Global styles
│   ├── package.json      # Frontend dependencies
│   └── .gitignore        # Git ignore file
│
└── README.md             # This file
```

---

## API Routes

### Authentication APIs

#### Signup

- **Endpoint:** `POST /api/auth/signup`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }
  ```
- **Response:** User ID and email

#### Login

- **Endpoint:** `POST /api/auth/login`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response:** User ID and email

### Reservation APIs

#### Create Reservation

- **Endpoint:** `POST /api/reservations`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "date": "2026-01-20",
    "time": "19:00",
    "guests": 4,
    "userId": "user_id"
  }
  ```

#### Get All Reservations

- **Endpoint:** `GET /api/reservations`
- **Response:** Array of all reservations

#### Get Single Reservation

- **Endpoint:** `GET /api/reservations/:id`
- **Response:** Single reservation object

#### Update Reservation

- **Endpoint:** `PUT /api/reservations/:id`
- **Body:** Same as Create Reservation (without userId)

#### Delete Reservation

- **Endpoint:** `DELETE /api/reservations/:id`
- **Response:** Deleted reservation object

---

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)

### 1. MongoDB Atlas Setup

1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user (username and password)
4. Get your connection string
5. Copy the connection string format and save it

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (if not already created)
# Edit .env and add your MongoDB Atlas connection string
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/restaurant_reservations?retryWrites=true&w=majority
# PORT=5000

# Start the server
npm start
```

**Expected Output:**

```
╔════════════════════════════════════════╗
║   Restaurant Reservation System       ║
║         Backend Server Running        ║
║     Server: http://localhost:5000    ║
╚════════════════════════════════════════╝
✅ MongoDB Connected Successfully
```

### 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The application will open at `http://localhost:3000`

---

## How to Use

### First Time Users

1. **Create Account:**

   - Click "Sign up here" on the login page
   - Enter email and password (min 6 characters)
   - Passwords must match
   - Click "Sign Up"

2. **Login:**

   - Use your registered email and password
   - Click "Login"

3. **Add Reservation:**

   - Fill in all fields in the form
   - Click "Add Reservation"
   - Reservation will appear in the table below

4. **View Reservations:**

   - All your reservations are displayed in the table
   - Shows: Name, Email, Phone, Date, Time, Guests

5. **Edit Reservation:**

   - Click the "Edit" button on any reservation
   - Modify the details
   - Click "Update Reservation"

6. **Delete Reservation:**

   - Click the "Delete" button on any reservation
   - Confirm deletion in the popup

7. **Logout:**
   - Click "Logout" button in the top right
   - You'll be redirected to login page

---

## Database Schema

### User Collection

```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String,
  createdAt: Date
}
```

### Reservation Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  name: String,
  email: String,
  phone: String,
  date: String (YYYY-MM-DD),
  time: String (HH:mm),
  guests: Number,
  createdAt: Date,
  updatedAt: Date
}
```

---

## Code Explanation for Viva

### Backend (server.js)

1. **Express Server:**

   - Simple Node.js server using Express framework
   - Listens on port 5000

2. **Middleware:**

   - `express.json()` - Parse JSON requests
   - `cors()` - Enable cross-origin requests (frontend communication)

3. **MongoDB Connection:**

   - Mongoose library for database connection
   - Connection string from environment variables

4. **Schemas:**

   - User schema for authentication
   - Reservation schema for CRUD operations
   - Simple validation on required fields

5. **APIs:**
   - Clean RESTful API design
   - Proper HTTP status codes (201, 200, 400, 404, 500)
   - Error handling for all routes
   - Input validation before database operations

### Frontend (React)

1. **Component Structure:**

   - Functional components with hooks
   - State management using `useState`
   - Side effects using `useEffect`

2. **Pages:**

   - LoginPage - User authentication
   - SignupPage - New user registration
   - ReservationPage - Main dashboard

3. **Components:**

   - ReservationForm - Form for creating/editing
   - ReservationList - Table display of reservations

4. **Features:**

   - Form validation
   - Error handling
   - Loading states
   - Responsive design
   - Clean CSS styling

5. **API Communication:**
   - Fetch API for HTTP requests
   - Proper error handling
   - Success/error messages to user

---

## Troubleshooting

### Issue: MongoDB Connection Error

**Solution:**

- Check your connection string in `.env`
- Ensure MongoDB Atlas cluster is active
- Verify IP whitelist includes your IP (or set to 0.0.0.0)

### Issue: CORS Error

**Solution:**

- Backend has CORS enabled by default
- Ensure frontend proxy is set correctly in `package.json`
- Check if backend is running on port 5000

### Issue: Login/Signup Not Working

**Solution:**

- Ensure backend server is running
- Check network tab in browser console
- Verify MongoDB connection

### Issue: Reservations Not Loading

**Solution:**

- Check if backend is running
- Verify MongoDB Atlas database exists
- Check browser console for errors

---

## Code Quality

- **Beginner-Friendly:** Simple, readable code with comments
- **Well-Commented:** Each section explains what it does
- **Error Handling:** Proper validation and error messages
- **Responsive Design:** Works on desktop and mobile
- **No Advanced Libraries:** Only essential dependencies

---

## Dependencies

### Backend

- **express** - Web framework
- **mongoose** - MongoDB object modeling
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Frontend

- **react** - UI library
- **react-dom** - React DOM rendering
- **react-scripts** - Build scripts

---

## License

This project is created for educational purposes as a college assignment.

---

## Author

Created as a Full-Stack MERN assignment for college evaluation.

---

## Important Notes for College Submission

1. **Easy to Explain:** All code is straightforward and easy to explain during viva
2. **Real Project:** Follows industry-standard MERN architecture
3. **Safe for Evaluation:** No complex or advanced features
4. **Complete CRUD:** Full functionality for Create, Read, Update, Delete
5. **Localhost Only:** Runs locally without deployment
6. **Production Ready Basics:** Proper error handling and validation

---

**Happy coding! 🚀**
