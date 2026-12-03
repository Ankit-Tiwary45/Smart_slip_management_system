# Fix Login Issues - Step by Step Guide

## Problem Identified

The login credentials might not be working due to:
1. Seed data not run or needs to be re-run
2. Database connection issues
3. Wrong credentials being used

## Solution Steps

### Step 1: Stop Backend Server
If your backend is running, stop it (Press `Ctrl + C` in the backend terminal)

### Step 2: Re-run Seed Script
```bash
cd backend
npm run seed
```

You should see output like:
```
Data cleared...
Admin created: admin@example.com
3 patients created
3 doctors created
3 prescriptions created
Seed data created successfully!

Login Credentials:
Admin: admin@example.com / admin123
Patient: john@example.com / patient123
Doctor: sarah@example.com / doctor123
```

### Step 3: Start Backend Server
```bash
npm run dev
```

Make sure you see:
```
MongoDB Connected: ...
Server running in development mode on port 5000
```

### Step 4: Try Login Again

Go to: http://localhost:3000/login

**For Admin:**
- Role: Select **"Admin"** from dropdown
- Email: `admin@example.com`
- Password: `admin123`

**For Patient:**
- Role: Select **"Patient"** from dropdown
- Email: `john@example.com`
- Password: `patient123`

**For Doctor:**
- Role: Select **"Doctor"** from dropdown
- Email: `sarah@example.com`
- Password: `doctor123`

---

## Common Issues & Fixes

### Issue 1: "Invalid credentials" Error

**Possible Causes:**
- Seed script not run
- Wrong email/password
- Wrong role selected

**Solution:**
1. Re-run seed script: `npm run seed`
2. Double-check credentials (copy-paste to avoid typos)
3. Make sure correct role is selected

### Issue 2: "Network Error" or Can't Connect

**Possible Causes:**
- Backend not running
- Wrong API URL

**Solution:**
1. Check backend is running on port 5000
2. Check `frontend/.env` has: `VITE_API_URL=http://localhost:5000/api`
3. Restart both servers

### Issue 3: Database Connection Error

**Possible Causes:**
- MongoDB not running
- Wrong MongoDB URI

**Solution:**
1. Check `backend/.env` file has correct `MONGODB_URI`
2. If using local MongoDB, make sure service is running
3. If using MongoDB Atlas, check connection string

### Issue 4: "Account is deactivated" Error

**Solution:**
- This shouldn't happen for admin (fixed in code)
- For patients/doctors, admin can activate them

---

## Verify Everything is Working

### Check Backend:
1. Backend terminal shows: `Server running in development mode on port 5000`
2. No error messages in backend terminal

### Check Frontend:
1. Frontend is running on port 3000
2. Can access: http://localhost:3000/login

### Check Database:
1. Seed script ran successfully
2. No MongoDB connection errors

### Test Login:
1. Select correct role
2. Enter exact credentials (case-sensitive email)
3. Click "Sign in"
4. Should redirect to dashboard

---

## Still Not Working?

### Debug Steps:

1. **Check Browser Console (F12):**
   - Look for error messages
   - Check Network tab for failed requests

2. **Check Backend Terminal:**
   - Look for error messages when you try to login
   - Check if request is received

3. **Verify Credentials:**
   - Make sure you're using the exact credentials from seed output
   - Email is case-sensitive
   - Password has no extra spaces

4. **Test API Directly:**
   - Use Postman or curl to test:
   ```bash
   curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@example.com","password":"admin123","role":"admin"}'
   ```

---

## Quick Fix Command

Run these commands in order:

```bash
# Stop backend (Ctrl+C if running)

# Re-seed database
cd backend
npm run seed

# Start backend
npm run dev

# In another terminal, start frontend
cd frontend
npm run dev
```

Then try logging in again with:
- **Admin**: admin@example.com / admin123
- **Patient**: john@example.com / patient123
- **Doctor**: sarah@example.com / doctor123

---

**After following these steps, login should work!** ✅

