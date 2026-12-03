const express = require('express');
const router = express.Router();
const { downloadPrescription } = require('../controllers/prescriptionController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/:id/download', downloadPrescription);

module.exports = router;

