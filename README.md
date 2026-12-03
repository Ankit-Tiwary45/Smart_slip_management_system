# Digital Prescription & Medical Record System

A comprehensive MERN stack application for managing digital prescriptions and medical records. This platform allows patients to maintain their complete medical history digitally, while doctors can create and manage prescriptions efficiently.

## Features

### Patient Features
- User registration and authentication
- Complete prescription history with search and filters
- Upload and manage medical reports/documents
- View prescription details with QR codes
- Download prescriptions as PDF
- Profile management

### Doctor Features
- Secure login and profile management
- View patient history
- Create digital prescriptions with multiple medicines
- Edit/update prescriptions
- Upload attachments to prescriptions
- Analytics dashboard (patients visited, prescriptions created)
- Patient search and management

### Admin Features
- User management (view, verify doctors, activate/deactivate users)
- **Doctor verification system** - Verify new doctor registrations
- System-wide analytics
- View all prescriptions
- Manage user accounts

> 📖 **See [ADMIN_VERIFY_DOCTORS_GUIDE.md](./ADMIN_VERIFY_DOCTORS_GUIDE.md) for detailed instructions on verifying doctors**

## Tech Stack

### Backend
- **Node.js** + **Express.js** - Server framework
- **MongoDB** + **Mongoose** - Database
- **JWT** + **bcrypt** - Authentication & Security
- **Cloudinary** - File uploads
- **PDFKit** - PDF generation
- **QRCode** - QR code generation
- **Winston** + **Morgan** - Logging

### Frontend
- **React.js** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icons

## Project Structure

```
dpRelation/
├── backend/
│   ├── config/          # Database, Cloudinary config
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth, error handling, upload
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── utils/           # Utilities (logger, seed data)
│   └── server.js        # Entry point
│
└── frontend/
    └── src/
        ├── api/         # API calls
        ├── components/  # Reusable components
        ├── context/     # React context (Auth)
        ├── dashboard/   # Dashboard pages
        ├── pages/       # Public pages
        ├── utils/       # Utilities
        └── App.jsx      # Main app component
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (for file uploads)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/digital-prescription
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:3000
```

4. Seed initial data (optional):
```bash
npm run seed
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional, for production):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm run dev
```

## Default Login Credentials

After running seed script:

- **Admin**: admin@example.com / admin123
- **Patient**: john@example.com / patient123
- **Doctor**: sarah@example.com / doctor123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register patient
- `POST /api/auth/login` - Login (patient/doctor/admin)
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Patient Routes
- `GET /api/patients/profile` - Get profile
- `PUT /api/patients/profile` - Update profile
- `GET /api/patients/prescriptions` - Get prescriptions
- `GET /api/patients/prescriptions/:id` - Get prescription detail
- `POST /api/patients/reports` - Upload report
- `DELETE /api/patients/reports/:id` - Delete report

### Doctor Routes
- `GET /api/doctors/profile` - Get profile
- `PUT /api/doctors/profile` - Update profile
- `GET /api/doctors/patients` - Get patients list
- `GET /api/doctors/patients/:id/history` - Get patient history
- `POST /api/doctors/prescriptions` - Create prescription
- `PUT /api/doctors/prescriptions/:id` - Update prescription
- `GET /api/doctors/prescriptions` - Get doctor's prescriptions
- `GET /api/doctors/analytics` - Get analytics

### Admin Routes
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/doctors/:id/verify` - Verify doctor
- `PUT /api/admin/users/:id/deactivate` - Deactivate user
- `PUT /api/admin/users/:id/activate` - Activate user
- `GET /api/admin/analytics` - Get system analytics
- `GET /api/admin/prescriptions` - Get all prescriptions

### Prescription Routes
- `GET /api/prescriptions/:id/download` - Download PDF

## Deployment

### Backend (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `cd backend && npm install`
4. Set start command: `cd backend && npm start`
5. Add environment variables from `.env`
6. Deploy

### Frontend (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to frontend directory
3. Run: `vercel`
4. Set environment variable: `VITE_API_URL` to your backend URL
5. Deploy

### Database (MongoDB Atlas)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in backend `.env`

## Environment Variables

### Backend
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `JWT_REFRESH_SECRET` - Refresh token secret
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend
- `VITE_API_URL` - Backend API URL

## Security Features

- JWT-based authentication with refresh tokens
- Password hashing with bcrypt
- Role-based access control (RBAC)
- CORS configuration
- Input validation with express-validator
- Secure file uploads with Cloudinary
- Error handling middleware

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support, email support@digitalprescription.com or create an issue in the repository.

