const jwt = require('jsonwebtoken');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Admin = require('../models/Admin');
const { generateToken, generateRefreshToken } = require('../middleware/auth');
const logger = require('../utils/logger');

// @desc    Register Patient
// @route   POST /api/auth/register
// @access  Public
exports.registerPatient = async (req, res, next) => {
  try {
    const { name, email, password, age, gender, blood_group } = req.body;

    // Check if patient exists
    const patientExists = await Patient.findOne({ email });
    if (patientExists) {
      return res.status(400).json({
        success: false,
        message: 'Patient already exists with this email',
      });
    }

    // Create patient
    const patient = await Patient.create({
      name,
      email,
      password,
      age,
      gender,
      blood_group,
    });

    const token = generateToken(patient._id, 'patient');
    const refreshToken = generateRefreshToken(patient._id, 'patient');

    res.status(201).json({
      success: true,
      token,
      refreshToken,
      user: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
        role: 'patient',
      },
    });
  } catch (error) {
    logger.error(`Register Patient Error: ${error.message}`);
    next(error);
  }
};

// @desc    Register Doctor
// @route   POST /api/auth/register-doctor
// @access  Public
exports.registerDoctor = async (req, res, next) => {
  try {
    const { name, email, password, specialization, experience, hospital, license_id } = req.body;

    // Check if doctor exists
    const doctorExists = await Doctor.findOne({ email });
    if (doctorExists) {
      return res.status(400).json({
        success: false,
        message: 'Doctor already exists with this email',
      });
    }

    // Check if license_id already exists
    const licenseExists = await Doctor.findOne({ license_id });
    if (licenseExists) {
      return res.status(400).json({
        success: false,
        message: 'License ID already exists',
      });
    }

    // Create doctor (not verified by default - admin needs to verify)
    const doctor = await Doctor.create({
      name,
      email,
      password,
      specialization,
      experience,
      hospital,
      license_id,

      isVerified: false, // Admin needs to verify
    });

    logger.info(`New doctor registered: ${doctor.email}, Verified Status: ${doctor.isVerified}`);

    // Double check verification status
    if (doctor.isVerified) {
      logger.warn(`Doctor ${doctor.email} was auto-verified! Resetting to false.`);
      doctor.isVerified = false;
      await doctor.save();
    }

    const token = generateToken(doctor._id, 'doctor');
    const refreshToken = generateRefreshToken(doctor._id, 'doctor');

    res.status(201).json({
      success: true,
      token,
      refreshToken,
      message: 'Registration successful! Please wait for admin verification.',
      user: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        role: 'doctor',
        isVerified: false,
      },
    });
  } catch (error) {
    logger.error(`Register Doctor Error: ${error.message}`);
    next(error);
  }
};

// @desc    Login User (Patient/Doctor/Admin)
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    let user;
    let userRole = role || 'patient';

    // Find user based on role
    if (userRole === 'patient') {
      user = await Patient.findOne({ email }).select('+password');
    } else if (userRole === 'doctor') {
      user = await Doctor.findOne({ email }).select('+password');
    } else if (userRole === 'admin') {
      user = await Admin.findOne({ email }).select('+password');
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid role',
      });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Check if user is active (admin doesn't have isActive field, so skip check for admin)
    if (userRole !== 'admin' && !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated',
      });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    const token = generateToken(user._id, userRole);
    const refreshToken = generateRefreshToken(user._id, userRole);

    res.json({
      success: true,
      token,
      refreshToken,
      user: {
        id: user._id,
        name: user.name || user.email,
        email: user.email,
        role: userRole,
        ...(userRole === 'doctor' && { isVerified: user.isVerified }),
      },
    });
  } catch (error) {
    logger.error(`Login Error: ${error.message}`);
    next(error);
  }
};

// @desc    Refresh Token
// @route   POST /api/auth/refresh
// @access  Public
exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token is required',
      });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const { id, role } = decoded;

    const newToken = generateToken(id, role);
    const newRefreshToken = generateRefreshToken(id, role);

    res.json({
      success: true,
      token: newToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    logger.error(`Refresh Token Error: ${error.message}`);
    return res.status(401).json({
      success: false,
      message: 'Invalid refresh token',
    });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const { role, id } = req.user;

    let user;
    if (role === 'patient') {
      user = await Patient.findById(id).select('-password');
    } else if (role === 'doctor') {
      user = await Doctor.findById(id).select('-password');
    } else if (role === 'admin') {
      user = await Admin.findById(id).select('-password');
    }

    if (user) {
      user = user.toObject();
      user.role = role;
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    logger.error(`Get Me Error: ${error.message}`);
    next(error);
  }
};

