# How to Get Cloudinary Credentials - Step by Step Guide

## Step 1: Create Cloudinary Account (If you don't have one)

1. Go to: **https://cloudinary.com/users/register/free**
2. Click **"Sign Up for Free"**
3. Fill in the registration form:
   - Email address
   - Password
   - Full name
   - Company name (optional)
4. Click **"Create Account"**
5. Verify your email if required

---

## Step 2: Access Your Dashboard

1. Go to: **https://cloudinary.com/console**
2. Login with your email and password
3. You'll be taken to your **Dashboard**

---

## Step 3: Find Your Credentials

Once you're in the Dashboard, you'll see your credentials displayed at the top. Look for a section that shows:

### Option A: Dashboard Home Page

On the main dashboard page, you'll see a section that looks like this:

```
Account Details
┌─────────────────────────────────────┐
│ Cloud name: your_cloud_name        │
│ API Key: 123456789012345            │
│ API Secret: ********************   │
└─────────────────────────────────────┘
```

### Option B: Settings Menu

If you don't see it on the home page:

1. Click on **"Settings"** in the left sidebar (gear icon)
2. Or go directly to: **https://cloudinary.com/console/settings**
3. Scroll down to find **"Product Environment Credentials"** section

---

## Step 4: Copy Your Credentials

You'll need these three values:

### 1. Cloud Name
- **What it looks like**: `dxyz123abc` or `my-cloud-name`
- **Where to find**: Usually visible in the dashboard header or settings
- **Example**: `dxyz123abc`

### 2. API Key
- **What it looks like**: A long number like `123456789012345`
- **Where to find**: In the Account Details section
- **Example**: `123456789012345`

### 3. API Secret
- **What it looks like**: A long string (usually hidden with asterisks `****`)
- **Where to find**: In the Account Details section
- **To reveal**: Click the **"Reveal"** or eye icon next to it
- **Example**: `abcdefghijklmnopqrstuvwxyz123456`

---

## Step 5: Add to Your .env File

Open your `backend/.env` file and replace these lines:

```env
# Before (placeholder values)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# After (with your actual values)
CLOUDINARY_CLOUD_NAME=dxyz123abc
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz123456
```

**Important**: 
- Don't include quotes around the values
- Don't add spaces before or after the `=` sign
- Keep the values exactly as shown in the dashboard

---

## Visual Guide

### Dashboard Layout:

```
┌─────────────────────────────────────────────┐
│  Cloudinary Dashboard                       │
├─────────────────────────────────────────────┤
│                                             │
│  Welcome to Cloudinary!                    │
│                                             │
│  Account Details:                           │
│  ┌─────────────────────────────────────┐  │
│  │ Cloud name: dxyz123abc              │  │
│  │ API Key: 123456789012345            │  │
│  │ API Secret: [Reveal] ************    │  │
│  └─────────────────────────────────────┘  │
│                                             │
│  [Click "Reveal" to see API Secret]        │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Alternative: Programmatic Access

If you can't find credentials in the dashboard:

1. Go to: **https://cloudinary.com/console/settings/account**
2. Look for **"Account Details"** section
3. Or check **"Security"** tab for API credentials

---

## Troubleshooting

### Problem: Can't see API Secret
- **Solution**: Click the **"Reveal"** button or eye icon next to the API Secret field
- If still hidden, try clicking on it or hovering over it

### Problem: Credentials not showing
- **Solution**: 
  - Make sure you're logged in
  - Check if your account is activated (check email)
  - Try refreshing the page

### Problem: Wrong credentials
- **Solution**: 
  - Double-check you copied the entire value
  - Make sure there are no extra spaces
  - Verify you're using the correct account

### Problem: Account is free tier
- **Solution**: That's fine! Free tier works perfectly for this project
- Free tier includes: 25 GB storage, 25 GB monthly bandwidth

---

## Security Tips

⚠️ **Important Security Notes:**

1. **Never share your API Secret** publicly
2. **Don't commit `.env` file** to Git (it's already in `.gitignore`)
3. **Keep credentials secure** - treat them like passwords
4. **If compromised**: Go to Settings → Security → Reset API Secret

---

## Quick Checklist

- [ ] Created Cloudinary account
- [ ] Logged into dashboard
- [ ] Found Cloud Name
- [ ] Found API Key
- [ ] Revealed and copied API Secret
- [ ] Added all three to `backend/.env` file
- [ ] Saved the `.env` file
- [ ] Verified no extra spaces or quotes

---

## Example of Complete .env Section

Here's what your Cloudinary section should look like in `backend/.env`:

```env
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=dxyz123abc
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz123456
```

**Note**: Replace with YOUR actual values from YOUR dashboard!

---

## Need Help?

If you're still having trouble:

1. **Screenshot**: Take a screenshot of your dashboard (hide sensitive info)
2. **Support**: Contact Cloudinary support at support@cloudinary.com
3. **Documentation**: Check https://cloudinary.com/documentation

---

**Once you have all three values, you're ready to configure your backend!** 🎉



