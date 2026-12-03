# Backend API Documentation

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with required variables (see `.env.example`)

3. Seed database (optional):
```bash
npm run seed
```

4. Start server:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

## API Base URL
- Development: `http://localhost:5000/api`
- Production: Your deployed backend URL

## Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Error Response Format

```json
{
  "success": false,
  "message": "Error message"
}
```

## Success Response Format

```json
{
  "success": true,
  "data": {...}
}
```

