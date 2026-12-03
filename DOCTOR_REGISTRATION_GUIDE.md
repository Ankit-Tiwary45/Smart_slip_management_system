# Doctor Registration Guide

## How Doctors Can Sign Up

Doctors can now register themselves through the application! Here's how:

### Step 1: Access Doctor Signup Page

Doctors can sign up in multiple ways:

1. **From Home Page:**
   - Go to: http://localhost:3000
   - Click **"Sign Up as Doctor"** button

2. **Direct URL:**
   - Go to: http://localhost:3000/signup-doctor

3. **From Login Page:**
   - Go to: http://localhost:3000/login
   - Click **"Sign up as Doctor"** link at the bottom

4. **From Patient Signup Page:**
   - Go to: http://localhost:3000/signup
   - Click **"Sign up as Doctor"** link at the bottom

### Step 2: Fill Registration Form

Doctors need to provide:

- **Full Name** (e.g., "Dr. John Doe")
- **Email** (unique email address)
- **Specialization** (e.g., "Cardiologist", "Pediatrician")
- **Experience** (years of experience)
- **Hospital/Clinic Name**
- **License ID** (unique medical license number)
- **Password** (minimum 6 characters)
- **Confirm Password**

### Step 3: Submit Registration

1. Fill all required fields
2. Click **"Register as Doctor"**
3. You'll see a success message: *"Registration successful! Please wait for admin verification before you can access your dashboard."*

### Step 4: Admin Verification

After registration:
- Doctor account is created but **not verified** (`isVerified: false`)
- Doctor can **login** but may see a verification pending message
- **Admin** needs to verify the doctor from Admin Dashboard:
  - Go to Admin Dashboard → Users
  - Find the doctor
  - Click **"Verify"** button
- Once verified, doctor has full access

### Step 5: Login

After registration (even before verification):
1. Go to: http://localhost:3000/login
2. Select **"Doctor"** from role dropdown
3. Enter email and password
4. Click **"Sign in"**
5. You'll be redirected to Doctor Dashboard

---

## Registration Flow

```
Doctor Registration
    ↓
Fill Form & Submit
    ↓
Account Created (isVerified: false)
    ↓
Can Login (but may have limited access)
    ↓
Admin Verifies Account
    ↓
Full Access Granted
```

---

## Important Notes

### For Doctors:

1. **License ID Must Be Unique**
   - Each doctor must have a unique license ID
   - If license ID already exists, registration will fail

2. **Email Must Be Unique**
   - Email cannot be used by another doctor or patient

3. **Verification Required**
   - Your account needs admin verification
   - You can login before verification, but some features may be limited
   - Contact admin if verification is taking too long

4. **Password Security**
   - Minimum 6 characters
   - Use eye icon to show/hide password while typing

### For Admins:

1. **Verify New Doctors**
   - Go to Admin Dashboard → Users
   - Filter by "Doctor" role
   - Look for doctors with "Pending" status
   - Click "Verify" button to approve

2. **Check License IDs**
   - Verify license IDs are legitimate
   - Ensure no duplicate license IDs

---

## API Endpoint

**Backend Endpoint:**
```
POST /api/auth/register-doctor
```

**Request Body:**
```json
{
  "name": "Dr. John Doe",
  "email": "doctor@example.com",
  "password": "doctor123",
  "specialization": "Cardiologist",
  "experience": 10,
  "hospital": "City General Hospital",
  "license_id": "DOC12345"
}
```

**Response:**
```json
{
  "success": true,
  "token": "...",
  "refreshToken": "...",
  "message": "Registration successful! Please wait for admin verification.",
  "user": {
    "id": "...",
    "name": "Dr. John Doe",
    "email": "doctor@example.com",
    "role": "doctor",
    "isVerified": false
  }
}
```

---

## Troubleshooting

### Issue: "License ID already exists"
- **Solution**: Use a different, unique license ID

### Issue: "Email already exists"
- **Solution**: Use a different email address or login if you already have an account

### Issue: Can't login after registration
- **Solution**: 
  - Make sure you selected "Doctor" role on login page
  - Check email and password are correct
  - Verify backend is running

### Issue: Account not verified
- **Solution**: 
  - Contact admin to verify your account
  - Or wait for admin to verify you from Admin Dashboard

---

## Summary

✅ **Doctors can now self-register**  
✅ **Registration form with all required fields**  
✅ **Password visibility toggle (eye icon)**  
✅ **Admin verification system**  
✅ **Links from Home, Login, and Signup pages**  
✅ **Clear messaging about verification process**

---

**Doctor registration is now fully functional!** 🎉

