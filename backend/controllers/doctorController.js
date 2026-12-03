const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const Prescription = require('../models/Prescription');
const QRCode = require('qrcode');
const cloudinary = require('../config/cloudinary');
const { uploadStream } = require('../utils/cloudinaryHelper');
const logger = require('../utils/logger');

// @desc    Get all verified doctors
// @route   GET /api/doctors
// @access  Public
exports.getAllDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find({ isVerified: true, isActive: true })
      .select('name specialization hospital experience')
      .sort({ name: 1 });

    res.json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    logger.error(`Get All Doctors Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get doctor profile
// @route   GET /api/doctors/profile
// @access  Private (Doctor)
exports.getProfile = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.user.id).select('-password');
    res.json({
      success: true,
      data: doctor,
    });
  } catch (error) {
    logger.error(`Get Doctor Profile Error: ${error.message}`);
    next(error);
  }
};

// @desc    Update doctor profile
// @route   PUT /api/doctors/profile
// @access  Private (Doctor)
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, specialization, experience, hospital } = req.body;

    const doctor = await Doctor.findByIdAndUpdate(
      req.user.id,
      { name, specialization, experience, hospital },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      data: doctor,
    });
  } catch (error) {
    logger.error(`Update Doctor Profile Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get all patients
// @route   GET /api/doctors/patients
// @access  Private (Doctor)
exports.getPatients = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { search, filter } = req.query;
    let query = { isActive: true };

    // Filter by doctor's patients (those who have prescriptions from this doctor)
    if (filter === 'my') {
      const doctorPrescriptions = await Prescription.find({
        doctor_id: req.user.id,
      }).distinct('patient_id');

      query._id = { $in: doctorPrescriptions };
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const patients = await Patient.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Patient.countDocuments(query);

    res.json({
      success: true,
      count: patients.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: patients,
    });
  } catch (error) {
    logger.error(`Get Patients Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get patient history
// @route   GET /api/doctors/patients/:patientId/history
// @access  Private (Doctor)
exports.getPatientHistory = async (req, res, next) => {
  try {
    const prescriptions = await Prescription.find({
      patient_id: req.params.patientId,
    })
      .populate('doctor_id', 'name specialization hospital')
      .sort({ date: -1 });

    const patient = await Patient.findById(req.params.patientId).select('-password');

    res.json({
      success: true,
      patient,
      prescriptions,
    });
  } catch (error) {
    logger.error(`Get Patient History Error: ${error.message}`);
    next(error);
  }
};

// @desc    Create prescription
// @route   POST /api/doctors/prescriptions
// @access  Private (Doctor)
exports.createPrescription = async (req, res, next) => {
  try {
    const { patient_id, disease, medicines, notes } = req.body;

    // Validate patient exists
    const patient = await Patient.findById(patient_id);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }

    // Handle file uploads if any
    const attachments = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadStream(file.buffer, {
          folder: 'prescription-attachments',
          resource_type: 'auto',
        });
        attachments.push({
          name: file.originalname,
          url: result.secure_url,
        });
      }
    }

    // Generate QR Code
    const prescriptionData = {
      patient_id,
      doctor_id: req.user.id,
      disease,
      date: new Date(),
    };
    const qrCodeData = JSON.stringify(prescriptionData);
    const qrCodeBuffer = await QRCode.toBuffer(qrCodeData);
    const qrCodeResult = await uploadStream(qrCodeBuffer, {
      folder: 'prescription-qrcodes',
      resource_type: 'image',
    });

    const prescription = await Prescription.create({
      patient_id,
      doctor_id: req.user.id,
      disease,
      medicines: JSON.parse(medicines || '[]'),
      notes,
      attachments,
      qrCode: qrCodeResult.secure_url,
    });

    const populatedPrescription = await Prescription.findById(prescription._id)
      .populate('patient_id', 'name email age gender blood_group')
      .populate('doctor_id', 'name specialization hospital');

    res.status(201).json({
      success: true,
      data: populatedPrescription,
    });
  } catch (error) {
    logger.error(`Create Prescription Error: ${error.message}`);
    next(error);
  }
};

// @desc    Update prescription
// @route   PUT /api/doctors/prescriptions/:id
// @access  Private (Doctor)
exports.updatePrescription = async (req, res, next) => {
  try {
    const { disease, medicines, notes } = req.body;

    let prescription = await Prescription.findOne({
      _id: req.params.id,
      doctor_id: req.user.id,
    });

    if (!prescription) {
      return res.status(404).json({
        success: false,
        message: 'Prescription not found',
      });
    }

    // Handle new file uploads
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadStream(file.buffer, {
          folder: 'prescription-attachments',
          resource_type: 'auto',
        });
        prescription.attachments.push({
          name: file.originalname,
          url: result.secure_url,
        });
      }
    }

    prescription.disease = disease || prescription.disease;
    prescription.medicines = medicines ? JSON.parse(medicines) : prescription.medicines;
    prescription.notes = notes !== undefined ? notes : prescription.notes;

    await prescription.save();

    const populatedPrescription = await Prescription.findById(prescription._id)
      .populate('patient_id', 'name email age gender blood_group')
      .populate('doctor_id', 'name specialization hospital');

    res.json({
      success: true,
      data: populatedPrescription,
    });
  } catch (error) {
    logger.error(`Update Prescription Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get doctor's prescriptions
// @route   GET /api/doctors/prescriptions
// @access  Private (Doctor)
exports.getPrescriptions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const prescriptions = await Prescription.find({ doctor_id: req.user.id })
      .populate('patient_id', 'name email age gender')
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Prescription.countDocuments({ doctor_id: req.user.id });

    res.json({
      success: true,
      count: prescriptions.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: prescriptions,
    });
  } catch (error) {
    logger.error(`Get Doctor Prescriptions Error: ${error.message}`);
    next(error);
  }
};

// @desc    Get doctor analytics
// @route   GET /api/doctors/analytics
// @access  Private (Doctor)
exports.getAnalytics = async (req, res, next) => {
  try {
    const totalPrescriptions = await Prescription.countDocuments({
      doctor_id: req.user.id,
    });

    const uniquePatients = await Prescription.distinct('patient_id', {
      doctor_id: req.user.id,
    });

    const prescriptionsThisMonth = await Prescription.countDocuments({
      doctor_id: req.user.id,
      date: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    });

    const recentPrescriptions = await Prescription.find({
      doctor_id: req.user.id,
    })
      .populate('patient_id', 'name')
      .sort({ date: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        totalPrescriptions,
        totalPatients: uniquePatients.length,
        prescriptionsThisMonth,
        recentPrescriptions,
      },
    });
  } catch (error) {
    logger.error(`Get Doctor Analytics Error: ${error.message}`);
    next(error);
  }
};

