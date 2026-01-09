# Installation & Execution Guide

## Complete Setup Instructions for Restaurant Table Reservation System

---

## Prerequisites

Before starting, ensure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for version control)
- **MongoDB Atlas Account** (free) - [Sign Up](https://www.mongodb.com/cloud/atlas)
- A code editor (VS Code recommended)

---

## Step 1: MongoDB Atlas Setup (5 minutes)

### 1.1 Create MongoDB Account

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click "Start Free"
3. Create account with:
   - Email
   - Password
   - Accept terms and continue

### 1.2 Create a Cluster

1. Click "Create" to create a new cluster
2. Select "Shared Cluster" (Free option)
3. Choose region closest to you (e.g., Mumbai for India)
4. Click "Create Cluster" (Takes 2-3 minutes)

### 1.3 Create Database User

1. Click on "Database Access" in left menu
2. Click "Add New Database User"
3. Enter:
   - **Username:** `mernuser` (remember this)
   - **Password:** `mernpass123` (remember this)
4. Click "Add User"

### 1.4 Get Connection String

1. Go back to "Clusters"
2. Click "Connect" button on your cluster
3. Click "Connect your application"
4. Copy the connection string
5. Replace `<username>` with your username
6. Replace `<password>` with your password

**Example Connection String:**

```
mongodb+srv://mernuser:mernpass123@cluster.mongodb.net/restaurant_reservations?retryWrites=true&w=majority
```

### 1.5 Allow IP Access

1. Click "Network Access" in left menu
2. Click "Add IP Address"
3. Select "Allow access from anywhere" (for development)
4. Click "Confirm"

---

## Step 2: Backend Setup

### 2.1 Navigate to Backend Folder

```powershell
cd "c:\Users\LOMESH\OneDrive\Desktop\projects web\MERN App\backend"
```

### 2.2 Configure Environment

1. Open `.env` file in notepad or VS Code
2. Replace the MongoDB URI with your connection string
3. Save the file

**Example .env file:**

```
MONGODB_URI=mongodb+srv://mernuser:mernpass123@cluster.mongodb.net/restaurant_reservations?retryWrites=true&w=majority
PORT=5000
```

### 2.3 Install Dependencies

```powershell
npm install
```

**Wait for installation to complete** (takes 2-3 minutes)

Expected output shows:

```
added X packages in Xm
```

### 2.4 Start Backend Server

```powershell
npm start
```

**Expected Output:**

```
✅ MongoDB Connected Successfully

╔════════════════════════════════════════╗
║   Restaurant Reservation System       ║
║         Backend Server Running        ║
║     Server: http://localhost:5000    ║
╚════════════════════════════════════════╝
```

✅ **Backend is now running!** Keep this terminal open.

---

## Step 3: Frontend Setup

### 3.1 Open New Terminal

In VS Code or PowerShell, open a **new terminal** (keep backend running in first terminal)

### 3.2 Navigate to Frontend Folder

```powershell
cd "c:\Users\LOMESH\OneDrive\Desktop\projects web\MERN App\frontend"
```

### 3.3 Install Dependencies

```powershell
npm install
```

**This may take 3-5 minutes.** Wait for completion.

Expected output:

```
added X packages in Xm
```

### 3.4 Start Frontend Server

```powershell
npm start
```

**Expected:** Browser automatically opens at `http://localhost:3000`

If not, manually open: `http://localhost:3000`

✅ **Frontend is now running!**

---

## Complete Setup Flow (Visual)

```
Terminal 1 - Backend:
1. cd backend
2. npm install ⏳ (2-3 min)
3. npm start ✅
   ↓
   Server running on :5000

Terminal 2 - Frontend:
1. cd frontend
2. npm install ⏳ (3-5 min)
3. npm start ✅
   ↓
   Browser opens on :3000
```

---

## Testing the Application

### Test 1: Create Account (Signup)

1. On the login page, click "Sign up here"
2. Fill form:
   - **Email:** `test@example.com`
   - **Password:** `Test@123`
   - **Confirm:** `Test@123`
3. Click "Sign Up"
4. See success message
5. Redirects to login page ✅

### Test 2: Login

1. Enter credentials:
   - **Email:** `test@example.com`
   - **Password:** `Test@123`
2. Click "Login"
3. You should see reservation page ✅

### Test 3: Create Reservation

1. Fill the form:
   - **Name:** `John Doe`
   - **Email:** `john@example.com`
   - **Phone:** `9876543210`
   - **Guests:** `4`
   - **Date:** Pick any future date
   - **Time:** `19:00`
2. Click "Add Reservation"
3. See it appear in table below ✅

### Test 4: Edit Reservation

1. Click "Edit" button on any reservation
2. Change some data (e.g., guests to 5)
3. Click "Update Reservation"
4. See changes in table ✅

### Test 5: Delete Reservation

1. Click "Delete" on any reservation
2. Confirm deletion
3. Reservation disappears from table ✅

### Test 6: Logout

1. Click "Logout" button (top right)
2. Back to login page ✅

---

## Troubleshooting

### Issue 1: "npm: The term 'npm' is not recognized"

**Solution:** Node.js not installed properly

```bash
# Install Node.js from https://nodejs.org/
# Then restart your computer
# Verify:
node --version
npm --version
```

### Issue 2: "Port 3000/5000 already in use"

**Solution for Windows (PowerShell as Admin):**

```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID_NUMBER> /F

# Try npm start again
```

### Issue 3: MongoDB Connection Error

**Solution:**

- Check your `.env` file has correct connection string
- Verify MongoDB Atlas cluster is active (in Atlas dashboard)
- Check IP whitelist includes 0.0.0.0 or your IP
- Try connecting in MongoDB Compass to test connection

### Issue 4: CORS Error (Frontend → Backend)

**Solution:**

- Ensure backend is running on port 5000
- Check `proxy` in frontend `package.json`:
  ```json
  "proxy": "http://localhost:5000"
  ```
- Restart both servers

### Issue 5: npm install stuck or very slow

**Solution:**

```powershell
# Clear cache
npm cache clean --force

# Try again
npm install

# Or use npm ci instead
npm ci
```

### Issue 6: "Cannot find module" errors

**Solution:**

```bash
# Delete node_modules folder
rmdir /s /q node_modules

# Delete package-lock.json
del package-lock.json

# Reinstall
npm install
```

---

## Useful Terminal Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Navigate to folder
cd path/to/folder

# List folder contents
ls (Mac/Linux) or dir (Windows)

# Kill process on port
netstat -ano | findstr :PORT
taskkill /PID <PID> /F

# Clear npm cache
npm cache clean --force

# Install specific package
npm install package-name

# Update all packages
npm update

# Check running processes
Get-Process (PowerShell)
```

---

## File Checklist

### Backend Files:

- ✅ `/backend/server.js` - Main server file
- ✅ `/backend/package.json` - Dependencies
- ✅ `/backend/.env` - Environment variables
- ✅ `/backend/.gitignore` - Git ignore rules

### Frontend Files:

- ✅ `/frontend/src/App.js` - Main component
- ✅ `/frontend/src/pages/LoginPage.js` - Login page
- ✅ `/frontend/src/pages/SignupPage.js` - Signup page
- ✅ `/frontend/src/pages/ReservationPage.js` - Main page
- ✅ `/frontend/src/components/ReservationForm.js` - Form component
- ✅ `/frontend/src/components/ReservationList.js` - List component
- ✅ `/frontend/src/styles/` - All CSS files
- ✅ `/frontend/package.json` - Dependencies
- ✅ `/frontend/public/index.html` - HTML template

### Documentation:

- ✅ `/README.md` - Main documentation
- ✅ `/QUICK_START.md` - Quick reference
- ✅ `/API_DOCUMENTATION.md` - API details
- ✅ `/INSTALLATION.md` - This file

---

## Quick Reference - Commands to Run

### First Time Setup:

```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend (after npm install finishes in backend)
cd frontend
npm install
npm start
```

### Subsequent Times:

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm start
```

---

## Next Steps After Setup

1. **Test All Features:** Follow the testing section above
2. **Explore Code:** Open files and understand the structure
3. **Make Changes:** Try modifying code and see live updates
4. **Take Screenshots:** For your submission
5. **Prepare Presentation:** Practice explaining your code
6. **Viva Preparation:** Review the key concepts

---

## Support & Resources

### Documentation Files:

- **README.md** - Complete project documentation
- **QUICK_START.md** - Quick setup guide
- **API_DOCUMENTATION.md** - All API details
- **INSTALLATION.md** - This file (detailed setup)

### External Resources:

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [Node.js Docs](https://nodejs.org/docs/)

### Common Errors & Solutions:

See the "Troubleshooting" section above for common issues.

---

## Success Indicators

✅ You'll know everything is working when:

1. Backend starts without errors
2. Frontend opens in browser automatically
3. Signup page loads with no errors
4. Can create and login to account
5. Can create, view, edit, delete reservations
6. No red errors in console
7. All buttons are clickable and responsive

---

## Ready to Code! 🚀

Your MERN application is now fully set up and ready to use.

**Happy developing!**

For issues, refer to the troubleshooting section or the comprehensive README.md file.

---

## Quick Viva Answers

**Q: How did you set up MongoDB?**
A: I created a free cluster on MongoDB Atlas, created a database user, got the connection string, and added it to the .env file.

**Q: What does the .env file contain?**
A: It contains MongoDB Atlas connection string and the port number for the backend server.

**Q: How are frontend and backend connected?**
A: The frontend uses fetch API to make HTTP requests to backend APIs running on port 5000.

**Q: How does authentication work?**
A: Users sign up with email/password. On login, we verify credentials and if correct, show the reservation dashboard.

**Q: What happens when I click "Add Reservation"?**
A: The frontend validates the form, sends data to backend, backend saves to MongoDB, and then displays it in the table.

---

**Document Created:** 2026-01-07  
**Version:** 1.0  
**Status:** Complete ✅
