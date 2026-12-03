# Troubleshooting Login Issues

## Default Login Credentials

After running the seed script, use these credentials:

### Patient Login
- **Email**: `john@example.com`
- **Password**: `patient123`
- **Role**: Select "Patient" from dropdown

### Doctor Login
- **Email**: `sarah@example.com`
- **Password**: `doctor123`
- **Role**: Select "Doctor" from dropdown

### Admin Login
- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Role**: Select "Admin" from dropdown

---

## Step-by-Step Troubleshooting

### Step 1: Verify Backend is Running

1. Check your backend terminal window
2. You should see:
   ```
   MongoDB Connected: ...
   Server running in development mode on port 5000
   ```

**If backend is NOT running:**
```bash
cd backend
npm run dev
```

### Step 2: Verify Database is Seeded

**Check if seed script was run:**

1. Open backend terminal
2. Run:
```bash
cd backend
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

**If you see errors:**
- Check MongoDB connection in `.env` file
- Make sure MongoDB is running (if using local MongoDB)

### Step 3: Check Login Page

1. Go to: http://localhost:3000/login
2. Make sure you:
   - Select the correct **Role** (Patient/Doctor/Admin)
   - Enter email **exactly** as shown (case-sensitive)
   - Enter password **exactly** as shown

### Step 4: Check Browser Console

1. Open browser (Chrome/Edge)
2. Press **F12** to open Developer Tools
3. Click **Console** tab
4. Try to login
5. Look for any error messages (red text)

**Common errors:**
- `Network Error` → Backend not running
- `401 Unauthorized` → Wrong credentials or role
- `500 Internal Server Error` → Backend error

### Step 5: Check Backend Terminal

Look at your backend terminal for error messages when you try to login.

---

## Common Issues & Solutions

### Issue 1: "Invalid credentials" Error

**Possible causes:**
- Wrong email or password
- Wrong role selected
- Database not seeded

**Solution:**
1. Re-run seed script:
   ```bash
   cd backend
   npm run seed
   ```
2. Double-check credentials (copy-paste to avoid typos)
3. Make sure correct role is selected

### Issue 2: "Network Error" or "Cannot connect"

**Possible causes:**
- Backend server not running
- Wrong API URL
- CORS issue

**Solution:**
1. Make sure backend is running on port 5000
2. Check `frontend/.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Restart both servers

### Issue 3: "User not found"

**Possible causes:**
- Database not seeded
- Wrong email

**Solution:**
1. Run seed script again:
   ```bash
   cd backend
   npm run seed
   ```
2. Verify email is correct (check for typos)

### Issue 4: Login page doesn't load

**Possible causes:**
- Frontend not running
- Wrong port

**Solution:**
1. Make sure frontend is running:
   ```bash
   cd frontend
   npm run dev
   ```
2. Check terminal for the correct port (might be 3001, 3002, etc.)

### Issue 5: Database connection error

**Possible causes:**
- MongoDB not running
- Wrong MongoDB URI

**Solution:**
1. Check `backend/.env` file:
   ```env
   MONGODB_URI=mongodb://localhost:27017/digital-prescription
   ```
2. If using MongoDB Atlas, make sure connection string is correct
3. Check MongoDB service is running (if local)

---

## Quick Test Checklist

- [ ] Backend server is running (port 5000)
- [ ] Frontend server is running (port 3000)
- [ ] MongoDB is connected (check backend terminal)
- [ ] Seed script was run successfully
- [ ] Correct role is selected on login page
- [ ] Email and password are correct (no typos)
- [ ] Browser console shows no errors
- [ ] Backend terminal shows no errors

---

## Manual Test - Create New User

If seed data doesn't work, try creating a new patient:

1. Go to: http://localhost:3000/signup
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Age: 25
   - Gender: Male
3. Click "Sign up"
4. Then try logging in with:
   - Email: test@example.com
   - Password: test123
   - Role: Patient

---

## Still Not Working?

1. **Check backend logs** - Look for error messages
2. **Check browser console** - Look for network errors
3. **Verify .env files** - Make sure all values are correct
4. **Restart everything**:
   - Stop backend (Ctrl+C)
   - Stop frontend (Ctrl+C)
   - Start backend again
   - Start frontend again

---

## Need More Help?

Share these details:
1. What error message you see (if any)
2. Backend terminal output
3. Browser console errors (F12 → Console)
4. Which credentials you're trying to use



