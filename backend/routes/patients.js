const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
  getPrescriptions,
  getPrescription,
  uploadReport,
  deleteReport,
} = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);
router.use(authorize('patient'));

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/prescriptions', getPrescriptions);
router.get('/prescriptions/:id', getPrescription);
router.post('/reports', upload.single('file'), uploadReport);
router.delete('/reports/:reportId', deleteReport);

module.exports = router;

