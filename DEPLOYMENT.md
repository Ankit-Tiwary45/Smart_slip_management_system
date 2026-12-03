# Deployment Guide

## Backend Deployment (Render)

### Step 1: Prepare Backend

1. Ensure your `package.json` has a `start` script:
```json
"scripts": {
  "start": "node server.js"
}
```

2. Create a `render.yaml` (optional) or configure via Render dashboard

### Step 2: Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: digital-prescription-backend
   - **Environment**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Root Directory**: `backend`

### Step 3: Environment Variables

Add these in Render dashboard → Environment:

```
NODE_ENV=production
PORT=10000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_REFRESH_SECRET=your_secure_refresh_secret
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=https://your-frontend-url.vercel.app
```

### Step 4: Deploy

Click "Create Web Service" and wait for deployment.

## Frontend Deployment (Vercel)

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Deploy

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Run deployment:
```bash
vercel
```

3. Follow prompts:
   - Link to existing project or create new
   - Set root directory: `frontend`
   - Override build settings: No (Vite auto-detected)

### Step 3: Environment Variables

In Vercel dashboard → Settings → Environment Variables:

```
VITE_API_URL=https://your-backend-url.onrender.com/api
```

### Step 4: Redeploy

After adding environment variables, redeploy:
```bash
vercel --prod
```

Or trigger redeploy from Vercel dashboard.

## MongoDB Atlas Setup

### Step 1: Create Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create a new cluster (Free tier: M0)

### Step 2: Configure Database

1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy connection string
4. Replace `<password>` with your database user password
5. Replace `<dbname>` with `digital-prescription`

### Step 3: Network Access

1. Go to Network Access
2. Add IP Address: `0.0.0.0/0` (for Render) or specific IPs
3. Save

### Step 4: Database User

1. Go to Database Access
2. Create database user
3. Set password (save it securely)
4. Grant "Atlas admin" or "Read and write" permissions

## Cloudinary Setup

### Step 1: Create Account

1. Go to [Cloudinary](https://cloudinary.com)
2. Sign up for free account

### Step 2: Get Credentials

1. Go to Dashboard
2. Copy:
   - Cloud Name
   - API Key
   - API Secret

### Step 3: Add to Backend Environment

Add these to Render environment variables:
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Environment variables set correctly
- [ ] MongoDB Atlas connection working
- [ ] Cloudinary configured
- [ ] CORS configured for frontend URL
- [ ] Test login functionality
- [ ] Test file uploads
- [ ] Test PDF download
- [ ] Verify all routes are working

## Troubleshooting

### Backend Issues

1. **Build fails**: Check Node.js version (should be 16+)
2. **Database connection fails**: Verify MongoDB URI and network access
3. **CORS errors**: Check FRONTEND_URL in environment variables

### Frontend Issues

1. **API calls fail**: Verify VITE_API_URL is set correctly
2. **Build fails**: Check for missing dependencies
3. **Routing issues**: Ensure Vercel rewrites are configured (auto-handled by Vite)

## Custom Domain (Optional)

### Backend (Render)

1. Go to Render dashboard → Your service → Settings
2. Add custom domain
3. Update DNS records as instructed

### Frontend (Vercel)

1. Go to Vercel dashboard → Your project → Settings → Domains
2. Add custom domain
3. Update DNS records as instructed
4. Update VITE_API_URL if backend also has custom domain

