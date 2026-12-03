# Admin Guide: How to Verify Doctors

## Overview

When doctors register themselves, their accounts are created but **not verified** by default. Admins need to verify doctors before they can fully access the system. This guide explains the complete verification process.

---

## Step-by-Step Process

### Step 1: Login as Admin

1. Go to: **http://localhost:3000/login**
2. Select **"Admin"** from the Role dropdown
3. Enter credentials:
   - **Email**: `admin@example.com`
   - **Password**: `admin123`
4. Click **"Sign in"**
5. You'll be redirected to **Admin Dashboard**

---

### Step 2: Navigate to User Management

From the Admin Dashboard:

1. Look at the **left sidebar**
2. Click on **"Users"** (or go directly to: http://localhost:3000/admin/users)

You'll see the **User Management** page.

---

### Step 3: Filter Doctors

On the User Management page:

1. Look for the **filter section** at the top
2. Find the **"Filter by Role"** dropdown
3. Select **"Doctors"** from the dropdown

This will show only doctors in the list.

**Alternative:** You can also search for a specific doctor by name or email using the search box.

---

### Step 4: Identify Unverified Doctors

In the doctors list, look for:

- **Yellow "Pending" badge** - This indicates the doctor is NOT verified yet
- **Green "Verified" badge** - This indicates the doctor is already verified

**Doctor Information Displayed:**
- Doctor's name
- Email address
- Specialization (blue badge)
- Verification status (Pending/Verified)
- Account status (Active/Inactive)

---

### Step 5: Verify the Doctor

For each **unverified doctor** (showing "Pending" badge):

1. Look at the **right side** of the doctor's card
2. You'll see a **green "Verify" button** with a checkmark icon (✓)
3. Click the **"Verify"** button
4. A success message will appear: *"Doctor verified successfully"*
5. The doctor's status will change from **"Pending"** to **"Verified"**

---

## Visual Guide

### What You'll See:

```
┌─────────────────────────────────────────────────────┐
│  User Management                                    │
├─────────────────────────────────────────────────────┤
│                                                     │
│  [Filter by Role: Doctors ▼]  [Search: ...]        │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │ 👤 Dr. John Doe                             │  │
│  │    doctor@example.com                       │  │
│  │    [Cardiologist] [Pending]                │  │
│  │    Status: Active                           │  │
│  │                          [✓ Verify] [✗]    │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │ 👤 Dr. Sarah Smith                          │  │
│  │    sarah@example.com                        │  │
│  │    [Pediatrician] [Verified]                │  │
│  │    Status: Active                           │  │
│  │                          [✗ Deactivate]     │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## What Happens After Verification

### For the Doctor:

1. **Status Changes:**
   - Badge changes from **"Pending"** (yellow) to **"Verified"** (green)
   - Doctor can now fully access all features

2. **Full Access Granted:**
   - Can create prescriptions
   - Can view all patients
   - Can access analytics
   - All doctor features unlocked

### For the Admin:

1. **Verification Button Disappears:**
   - Once verified, the "Verify" button is no longer shown
   - Only "Deactivate" button remains

2. **Updated Count:**
   - Verified doctors count increases in Analytics dashboard

---

## Additional Admin Actions

### View All Doctors (Including Verified)

1. Go to **User Management** page
2. Filter by **"Doctors"**
3. You'll see both verified and unverified doctors
4. Verified doctors show **green "Verified" badge**
5. Unverified doctors show **yellow "Pending" badge** with **"Verify" button**

### Search for Specific Doctor

1. Use the **search box** at the top
2. Type doctor's name or email
3. Results will filter automatically
4. Find the doctor and verify if needed

### Deactivate/Activate Doctors

- **Deactivate**: Click red **"Deactivate"** button (removes access)
- **Activate**: Click green **"Activate"** button (restores access)

**Note:** Deactivation is different from verification. A verified doctor can be deactivated.

---

## Verification Checklist

Before verifying a doctor, you may want to check:

- [ ] Doctor's name matches registration
- [ ] Email is valid
- [ ] Specialization is appropriate
- [ ] License ID is provided (check doctor's profile if needed)
- [ ] Hospital/Clinic name is legitimate

---

## Quick Reference

### Navigation Path:
```
Admin Dashboard → Users (Sidebar) → Filter "Doctors" → Click "Verify"
```

### Direct URL:
```
http://localhost:3000/admin/users
```

### API Endpoint:
```
PUT /api/admin/doctors/:id/verify
```

---

## Troubleshooting

### Issue: "Verify" button not showing

**Possible Causes:**
- Doctor is already verified
- You're not logged in as admin
- Doctor doesn't exist

**Solution:**
- Check if doctor shows "Verified" badge (already verified)
- Make sure you're logged in as admin
- Refresh the page

### Issue: "Failed to verify doctor" error

**Possible Causes:**
- Backend server not running
- Network error
- Doctor ID not found

**Solution:**
- Check backend is running
- Check browser console for errors
- Refresh page and try again

### Issue: Can't see doctors list

**Possible Causes:**
- No doctors registered yet
- Filter is set incorrectly
- Search is filtering out results

**Solution:**
- Clear search box
- Set filter to "Doctors" or "All Users"
- Check if any doctors exist in database

---

## Best Practices

1. **Verify Regularly:**
   - Check for new unverified doctors daily
   - Verify legitimate doctors promptly

2. **Review Information:**
   - Check doctor's details before verifying
   - Verify license IDs if possible

3. **Keep Records:**
   - Note which doctors you've verified
   - Track verification dates if needed

4. **Communicate:**
   - Doctors are notified when verified (via status change)
   - They can check their verification status in profile

---

## Summary

**To Verify a Doctor:**

1. ✅ Login as Admin
2. ✅ Go to User Management (Admin Dashboard → Users)
3. ✅ Filter by "Doctors"
4. ✅ Find doctor with "Pending" badge
5. ✅ Click green "Verify" button
6. ✅ Doctor is now verified!

**Verification Status:**
- **Pending** (Yellow) = Not verified, needs admin action
- **Verified** (Green) = Verified, full access granted

---

## Related Features

- **View Doctor Details**: Click on doctor to see full profile
- **Deactivate Doctor**: Remove access if needed
- **Analytics**: See verified doctors count in Analytics dashboard
- **Search**: Find specific doctors quickly

---

**That's it! You now know how to verify doctors as an admin.** 🎉

