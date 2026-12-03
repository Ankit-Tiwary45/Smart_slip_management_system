const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Prescription = require('../models/Prescription');
const logger = require('../utils/logger');

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
exports.getUsers = async (req, res, next) => {
  try {
    const { role, search, page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    let users, total;
    if (role === 'patient') {
      users = await Patient.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit);
      total = await Patient.countDocuments(query);
    } else if (role === 'doctor') {
      users = await Doctor.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit);
      total = await Doctor.countDocuments(query);
    } else {
      // Get both
      const patients = await Patient.find(query).select('-password').sort({ createdAt: -1 });
      const doctors = await Doctor.find(query).select('-password').sort({ createdAt: -1 });
      users = [...patients, ...doctors];
      total = patients.length + doctors.length;
    }

    // Convert to plain objects and add role
    users = users.map(user => {
      const userObj = user.toObject();
      userObj.role = user.specialization ? 'doctor' : 'patient';
      return userObj;
    });

    res.json({
      success: true,
      count: users.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: users,
    });
  } catch (error) {
    logger.error(`Get Users Error: ${error.message}`);
    next(error);
  }
};

// @desc    Verify doctor
// @route   PUT /api/admin/doctors/:id/verify
// @access  Private (Admin)
exports.verifyDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { isVerified: true },
      { new: true }
    ).select('-password');

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
      });
    }

    res.json({
      success: true,
      message: 'Doctor verified successfully',
      data: doctor,
    });
  } catch (error) {
    logger.error(`Verify Doctor Error: ${error.message}`);
    next(error);
  }
};

// @desc    Deactivate user
// @route   PUT /api/admin/users/:id/deactivate
// @access  Private (Admin)
exports.deactivateUser = async (req, res, next) => {
  try {
    const { role } = req.query;

    let user;
    if (role === 'patient') {
      user = await Patient.findByIdAndUpdate(
        req.params.id,
        { isActive: false },
        { new: true }
      ).select('-password');
    } else if (role === 'doctor') {
      user = await Doctor.findByIdAndUpdate(
        req.params.id,
        { isActive: false },
        { new: true }
      ).select('-password');
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please specify role',
      });
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      message: 'User deactivated successfully',
      data: user,
    });
  } catch (error) {
    logger.error(`Deactivate User Error: ${error.message}`);
    next(error);
  }
};

// @desc    Activate user
// @route   PUT /api/admin/users/:id/activate
// @access  Private (Admin)
exports.activateUser = async (req, res, next) => {
  try {
    const { role } = req.query;

    let user;
    if (role === 'patient') {
      user = await Patient.findByIdAndUpdate(
        req.params.id,
        { isActive: true },
        { new: true }
      ).select('-password');
    } else if (role === 'doctor') {
      user = await Doctor.findByIdAndUpdate(
        req.params.id,
        { isActive: true },
        { new: true }
      ).select('-password');
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please specify role',
      });
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      message: 'User activated successfully',
      data: user,
    });
  } catch (error) {
    logger.error(`Activate User Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get system analytics
// @route   GET /api/admin/analytics
// @access  Private (Admin)
exports.getAnalytics = async (req, res, next) => {
  try {
    const totalPatients = await Patient.countDocuments();
    const totalDoctors = await Doctor.countDocuments();
    const verifiedDoctors = await Doctor.countDocuments({ isVerified: true });
    const totalPrescriptions = await Prescription.countDocuments();

    const activePatients = await Patient.countDocuments({ isActive: true });
    const activeDoctors = await Doctor.countDocuments({ isActive: true });

    const prescriptionsThisMonth = await Prescription.countDocuments({
      date: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    });

    const recentRegistrations = {
      patients: await Patient.countDocuments({
        createdAt: {
          $gte: new Date(new Date().setDate(new Date().getDate() - 30)),
        },
      }),
      doctors: await Doctor.countDocuments({
        createdAt: {
          $gte: new Date(new Date().setDate(new Date().getDate() - 30)),
        },
      }),
    };

    res.json({
      success: true,
      data: {
        totalPatients,
        totalDoctors,
        verifiedDoctors,
        activePatients,
        activeDoctors,
        totalPrescriptions,
        prescriptionsThisMonth,
        recentRegistrations,
      },
    });
  } catch (error) {
    logger.error(`Get Analytics Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get all prescriptions
// @route   GET /api/admin/prescriptions
// @access  Private (Admin)
exports.getPrescriptions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const prescriptions = await Prescription.find()
      .populate('patient_id', 'name email')
      .populate('doctor_id', 'name specialization')
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Prescription.countDocuments();

    res.json({
      success: true,
      count: prescriptions.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: prescriptions,
    });
  } catch (error) {
    logger.error(`Get Prescriptions Error: ${error.message}`);
    next(error);
  }
};

