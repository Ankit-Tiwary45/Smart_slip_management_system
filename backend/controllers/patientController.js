const Patient = require('../models/Patient');
const Prescription = require('../models/Prescription');
const cloudinary = require('../config/cloudinary');
const { uploadStream } = require('../utils/cloudinaryHelper');
const logger = require('../utils/logger');

// @desc    Get patient profile
// @route   GET /api/patients/profile
// @access  Private (Patient)
exports.getProfile = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.user.id).select('-password');
    res.json({
      success: true,
      data: patient,
    });
  } catch (error) {
    logger.error(`Get Profile Error: ${error.message}`);
    next(error);
  }
};

// @desc    Update patient profile
// @route   PUT /api/patients/profile
// @access  Private (Patient)
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, age, gender, blood_group } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      req.user.id,
      { name, age, gender, blood_group },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      data: patient,
    });
  } catch (error) {
    logger.error(`Update Profile Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get prescription history
// @route   GET /api/patients/prescriptions
// @access  Private (Patient)
exports.getPrescriptions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { doctor, date, disease } = req.query;

    let query = { patient_id: req.user.id };

    if (doctor) {
      query.doctor_id = doctor;
    }
    if (disease) {
      query.disease = { $regex: disease, $options: 'i' };
    }
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const prescriptions = await Prescription.find(query)
      .populate('doctor_id', 'name specialization hospital')
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Prescription.countDocuments(query);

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

// @desc    Get single prescription
// @route   GET /api/patients/prescriptions/:id
// @access  Private (Patient)
exports.getPrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.findOne({
      _id: req.params.id,
      patient_id: req.user.id,
    }).populate('doctor_id', 'name specialization hospital license_id');

    if (!prescription) {
      return res.status(404).json({
        success: false,
        message: 'Prescription not found',
      });
    }

    res.json({
      success: true,
      data: prescription,
    });
  } catch (error) {
    logger.error(`Get Prescription Error: ${error.message}`);
    next(error);
  }
};

// @desc    Upload report
// @route   POST /api/patients/reports
// @access  Private (Patient)
exports.uploadReport = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file',
      });
    }

    const result = await uploadStream(req.file.buffer, {
      folder: 'medical-reports',
      resource_type: 'auto',
    });

    const patient = await Patient.findByIdAndUpdate(
      req.user.id,
      {
        $push: {
          reports: {
            name: req.file.originalname,
            url: result.secure_url,
          },
        },
      },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Report uploaded successfully',
      data: patient.reports[patient.reports.length - 1],
    });
  } catch (error) {
    logger.error(`Upload Report Error: ${error.message}`);
    next(error);
  }
};

// @desc    Delete report
// @route   DELETE /api/patients/reports/:reportId
// @access  Private (Patient)
exports.deleteReport = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.user.id);
    const report = patient.reports.id(req.params.reportId);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found',
      });
    }

    patient.reports.pull(req.params.reportId);
    await patient.save();

    res.json({
      success: true,
      message: 'Report deleted successfully',
    });
  } catch (error) {
    logger.error(`Delete Report Error: ${error.message}`);
    next(error);
  }
};

