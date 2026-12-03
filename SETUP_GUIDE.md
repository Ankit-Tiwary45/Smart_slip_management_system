# Step-by-Step Setup Guide - Run on Your Laptop

This guide will help you set up and run the Digital Prescription & Medical Record System on your local machine.

## Prerequisites

Before starting, ensure you have the following installed:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: Open terminal/command prompt and run:
     ```bash
     node --version
     npm --version
     ```

2. **MongoDB** (Choose one option):
   - **Option A**: MongoDB Community Edition (Local)
     - Download from: https://www.mongodb.com/try/download/community
     - Install and start MongoDB service
   - **Option B**: MongoDB Atlas (Cloud - Recommended for beginners)
     - Sign up at: https://www.mongodb.com/cloud/atlas/register
     - Create a free cluster (M0)
     - Get connection string (we'll use this later)

3. **Cloudinary Account** (For file uploads)
   - Sign up at: https://cloudinary.com/users/register/free
   - Get your credentials from Dashboard

4. **Git** (Optional, if cloning from repository)
   - Download from: https://git-scm.com/downloads

---

## Step 1: Open Project in Terminal

1. Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux)
2. Navigate to your project directory:
   ```bash
   cd C:\Users\ankit\OneDrive\Portfolio\dpRelation
   ```

---

## Step 2: Set Up Backend

### 2.1 Install Backend Dependencies

```bash
cd backend
npm install
```

This will install all required packages. Wait for it to complete (may take 2-3 minutes).

### 2.2 Create Backend Environment File

1. In the `backend` folder, create a new file named `.env`
2. Copy the following content and fill in your values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
# Option 1: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/digital-prescription

# Option 2: MongoDB Atlas (Replace with your connection string)
# MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/digital-prescription?retryWrites=true&w=majority

# JWT Secrets (Change these to random strings)
JWT_SECRET=your_super_secret_jwt_key_change_this_12345
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this_67890
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# Cloudinary Configuration (Get from https://cloudinary.com/console)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**How to fill the values:**

- **MONGODB_URI**: 
  - For local MongoDB: `mongodb://localhost:27017/digital-prescription`
  - For MongoDB Atlas: Get connection string from Atlas dashboard → Connect → Connect your application
  
- **JWT_SECRET & JWT_REFRESH_SECRET**: 
  - Generate random strings (you can use: https://randomkeygen.com/)
  - Or use any long random strings (minimum 32 characters recommended)

- **Cloudinary Credentials**:
  - Login to Cloudinary dashboard
  - Copy Cloud Name, API Key, and API Secret

### 2.3 Seed Database (Optional but Recommended)

This will create test users (admin, patients, doctors) for testing:

```bash
npm run seed
```

You should see:
```
Data cleared...
Admin created: admin@example.com
3 patients created
3 doctors created
3 prescriptions created
Seed data created successfully!
```

**Default Login Credentials:**
- Admin: `admin@example.com` / `admin123`
- Patient: `john@example.com` / `patient123`
- Doctor: `sarah@example.com` / `doctor123`

### 2.4 Start Backend Server

```bash
npm run dev
```

You should see:
```
MongoDB Connected: ...
Server running in development mode on port 5000
```

**Keep this terminal window open!** The backend server is now running.

---

## Step 3: Set Up Frontend

### 3.1 Open a New Terminal Window

1. Open a **new** terminal/command prompt window
2. Navigate to the project directory again:
   ```bash
   cd C:\Users\ankit\OneDrive\Portfolio\dpRelation
   ```

### 3.2 Install Frontend Dependencies

```bash
cd frontend
npm install
```

Wait for installation to complete (may take 2-3 minutes).

### 3.3 Create Frontend Environment File (Optional)

1. In the `frontend` folder, create a file named `.env`
2. Add the following:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

**Note:** This is optional as the frontend defaults to `http://localhost:5000/api` if not specified.

### 3.4 Start Frontend Development Server

```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

**Keep this terminal window open too!**

---

## Step 4: Access the Application

1. Open your web browser
2. Go to: **http://localhost:3000**
3. You should see the home page!

---

## Step 5: Test the Application

### 5.1 Test Patient Registration

1. Click **"Sign Up"** or go to: http://localhost:3000/signup
2. Fill in the registration form:
   - Name: Your Name
   - Email: your-email@example.com
   - Password: (at least 6 characters)
   - Age: Your age
   - Gender: Select from dropdown
   - Blood Group: (Optional)
3. Click **"Sign up"**
4. You should be redirected to login page

### 5.2 Test Login

1. Go to: http://localhost:3000/login
2. Select role: **Patient**
3. Use seeded credentials or your new account:
   - Email: `john@example.com`
   - Password: `patient123`
4. Click **"Sign in"**
5. You should be redirected to Patient Dashboard

### 5.3 Test Doctor Login

1. Logout (click logout in navbar)
2. Go to login page
3. Select role: **Doctor**
4. Use credentials:
   - Email: `sarah@example.com`
   - Password: `doctor123`
5. You should see Doctor Dashboard

### 5.4 Test Admin Login

1. Logout
2. Go to login page
3. Select role: **Admin**
4. Use credentials:
   - Email: `admin@example.com`
   - Password: `admin123`
5. You should see Admin Dashboard

---

## Troubleshooting

### Backend Issues

**Problem: `npm install` fails**
- Solution: Make sure Node.js is installed correctly
- Try: `node --version` (should show v16 or higher)

**Problem: MongoDB connection error**
- Solution: 
  - If using local MongoDB: Make sure MongoDB service is running
  - If using Atlas: Check connection string and network access settings

**Problem: Port 5000 already in use**
- Solution: Change PORT in `.env` file to another port (e.g., 5001)
- Update `FRONTEND_URL` accordingly

**Problem: `npm run seed` fails**
- Solution: Make sure MongoDB is connected first
- Check `.env` file has correct `MONGODB_URI`

### Frontend Issues

**Problem: `npm install` fails**
- Solution: Make sure Node.js is installed
- Try deleting `node_modules` folder and `package-lock.json`, then run `npm install` again

**Problem: Frontend can't connect to backend**
- Solution: 
  - Make sure backend is running on port 5000
  - Check `VITE_API_URL` in frontend `.env` file
  - Check browser console for errors

**Problem: Port 3000 already in use**
- Solution: Vite will automatically use next available port (3001, 3002, etc.)
- Check terminal output for the actual port number

**Problem: CORS errors**
- Solution: Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL

### General Issues

**Problem: Changes not reflecting**
- Solution: 
  - Backend: Restart server (Ctrl+C, then `npm run dev`)
  - Frontend: Vite auto-reloads, but if needed, restart (Ctrl+C, then `npm run dev`)

**Problem: Can't find `.env` file**
- Solution: Make sure file is named exactly `.env` (not `.env.txt`)
- On Windows: You may need to enable "Show hidden files" in File Explorer

---

## Quick Reference Commands

### Backend Terminal
```bash
cd backend
npm install          # Install dependencies (first time only)
npm run seed         # Seed database (first time only)
npm run dev          # Start development server
```

### Frontend Terminal
```bash
cd frontend
npm install          # Install dependencies (first time only)
npm run dev          # Start development server
```

### To Stop Servers
- Press `Ctrl + C` in the terminal where server is running

---

## Next Steps

Once everything is running:

1. ✅ Explore Patient Dashboard
2. ✅ Create a prescription as Doctor
3. ✅ View prescriptions as Patient
4. ✅ Test file uploads
5. ✅ Download prescription PDF
6. ✅ Explore Admin dashboard

---

## Need Help?

If you encounter any issues:

1. Check the error message in terminal
2. Check browser console (F12 → Console tab)
3. Verify all environment variables are set correctly
4. Make sure both servers are running
5. Check MongoDB connection

---

## Summary Checklist

- [ ] Node.js installed and verified
- [ ] MongoDB set up (local or Atlas)
- [ ] Cloudinary account created
- [ ] Backend dependencies installed
- [ ] Backend `.env` file created and configured
- [ ] Database seeded (optional)
- [ ] Backend server running on port 5000
- [ ] Frontend dependencies installed
- [ ] Frontend `.env` file created (optional)
- [ ] Frontend server running on port 3000
- [ ] Application accessible at http://localhost:3000
- [ ] Can login with test credentials

**Once all checkboxes are done, you're ready to go! 🎉**




