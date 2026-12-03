const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  registerPatient,
  registerDoctor,
  login,
  refreshToken,
  getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Validation middleware
const registerPatientValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('age').isInt({ min: 1, max: 150 }).withMessage('Please provide a valid age'),
  body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Please provide a valid gender'),
];

const registerDoctorValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('specialization').trim().notEmpty().withMessage('Specialization is required'),
  body('experience').isInt({ min: 0 }).withMessage('Experience must be a valid number'),
  body('hospital').trim().notEmpty().withMessage('Hospital name is required'),
  body('license_id').trim().notEmpty().withMessage('License ID is required'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

router.post('/register', registerPatientValidation, registerPatient);
router.post('/register-doctor', registerDoctorValidation, registerDoctor);
router.post('/login', loginValidation, login);
router.post('/refresh', refreshToken);
router.get('/me', protect, getMe);

module.exports = router;

