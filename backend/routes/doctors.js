const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getPatients,
  getPatientHistory,
  createPrescription,
  updatePrescription,
  getPrescriptions,
  getAnalytics,
  getAllDoctors,
} = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);

router.get('/', getAllDoctors);

router.use(authorize('doctor'));

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/patients', getPatients);
router.get('/patients/:patientId/history', getPatientHistory);
router.post('/prescriptions', upload.array('files', 5), createPrescription);
router.put('/prescriptions/:id', upload.array('files', 5), updatePrescription);
router.get('/prescriptions', getPrescriptions);
router.get('/analytics', getAnalytics);

module.exports = router;

