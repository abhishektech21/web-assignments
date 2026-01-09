# Quick Start Guide - Restaurant Reservation System

## ⚡ 5-Minute Setup

### Step 1: Get MongoDB Atlas URL

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account or login
3. Create a cluster (takes 2-3 minutes)
4. Go to "Database" → "Connect" → "Drivers"
5. Copy the connection string
6. Replace `<username>` and `<password>` with your database user credentials

### Step 2: Configure Backend

```bash
# Open backend folder
cd backend

# Edit .env file
# Paste your MongoDB connection string
# Example:
# MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/restaurant_reservations?retryWrites=true&w=majority
# PORT=5000
```

### Step 3: Install & Run Backend

```bash
# In backend folder
npm install
npm start

# You should see:
# ✅ MongoDB Connected Successfully
# Server: http://localhost:5000
```

### Step 4: Install & Run Frontend

```bash
# Open another terminal
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Browser will open at http://localhost:3000
```

---

## 🧪 Test the Application

### Test Signup

1. Click "Sign up here" on login page
2. Enter:
   - Email: `test@example.com`
   - Password: `password123`
   - Confirm: `password123`
3. Click "Sign Up"

### Test Login

1. Enter same credentials
2. Click "Login"
3. You should be on Reservation page

### Test Create Reservation

Fill the form with:

- Name: John Doe
- Email: john@example.com
- Phone: 9876543210
- Guests: 4
- Date: 2026-01-20
- Time: 19:00

Click "Add Reservation" → It appears in table

### Test Edit

Click "Edit" on any reservation → Change details → "Update Reservation"

### Test Delete

Click "Delete" on any reservation → Confirm → It disappears

---

## 📱 Testing Checklist

- [x] Signup works
- [x] Login works
- [x] Create reservation works
- [x] View all reservations works
- [x] Edit reservation works
- [x] Delete reservation works
- [x] Logout works
- [x] Form validation works
- [x] Error messages display correctly

---

## 🐛 Common Issues & Solutions

### Port Already in Use

```bash
# If port 3000 is already in use
# Kill the process or use a different port

# For Windows (in PowerShell as Admin):
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or specify different port:
set PORT=3001 && npm start
```

### MongoDB Connection Failed

- Check internet connection
- Verify connection string is correct
- Ensure MongoDB Atlas cluster is active
- Check IP whitelist (add 0.0.0.0 or your IP)

### CORS Error

- Make sure backend is running on port 5000
- Check `proxy` setting in frontend package.json
- Restart both frontend and backend

### npm install takes too long

```bash
# Use npm ci instead
npm ci

# Or clear npm cache
npm cache clean --force
```

---

## 📚 Quick Reference

### Important URLs

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- MongoDB Atlas: `https://cloud.mongodb.com`

### File Structure Overview

```
Backend Features:
- Authentication (Login/Signup)
- Create Reservation
- View All Reservations
- Update Reservation
- Delete Reservation

Frontend Features:
- Login/Signup Pages
- Reservation Form
- Reservation Table
- Edit/Delete Buttons
- User Session Management
```

### Key Shortcuts

- Save file: `Ctrl+S`
- Terminal: `Ctrl+J`
- Clear console: `clear` command
- Stop server: `Ctrl+C`
- New terminal: `Ctrl+Shift+\`` (vs code)

---

## 🎯 Viva Questions & Answers

**Q: What is your project about?**
A: It's a restaurant table reservation system where users can sign up, login, and manage reservations.

**Q: What technologies did you use?**
A: MERN stack - MongoDB (database), Express (backend server), React (frontend), Node.js (runtime).

**Q: How does authentication work?**
A: Users create account with email and password. On login, we verify credentials and maintain session.

**Q: Explain the reservation flow?**
A: Create form sends data to backend API → Backend validates and saves to MongoDB → Displays in table → Can edit or delete.

**Q: How many APIs did you create?**
A: 6 APIs - 2 for auth (signup/login) and 4 for CRUD (create, read, update, delete).

**Q: What does your database look like?**
A: Two collections - User (for authentication) and Reservation (stores reservation details).

**Q: How do frontend and backend communicate?**
A: Frontend uses fetch API to make HTTP requests to backend APIs. Backend returns JSON responses.

**Q: What validation did you implement?**
A: Required fields validation, password matching, email uniqueness, MongoDB ID validation.

---

## 📝 Sample Test Data

### User Account

```
Email: student@example.com
Password: student123
```

### Reservation

```
Name: Rahul Kumar
Email: rahul@example.com
Phone: 9876543210
Date: 2026-01-25
Time: 20:00
Guests: 4
```

---

## ✅ Submission Checklist

- [x] Project runs on localhost without errors
- [x] All CRUD operations work
- [x] Authentication works (signup/login)
- [x] Code is well-commented
- [x] Clean folder structure
- [x] README is comprehensive
- [x] No advanced/external libraries
- [x] Easy to explain

---

## 🚀 Ready to Present!

Your MERN project is now complete and ready for college evaluation.

**Final Steps:**

1. Test everything works
2. Take screenshots for demonstration
3. Prepare brief explanation
4. Practice viva questions

**Good Luck! 🎉**
