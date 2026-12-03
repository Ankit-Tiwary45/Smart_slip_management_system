const express = require('express');
const {
    bookAppointment,
    getDoctorAppointments,
    getPatientAppointments,
    updateAppointmentStatus,
    getDoctorSlots,
    updateAvailability
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('patient'), bookAppointment);
router.get('/doctor', protect, authorize('doctor'), getDoctorAppointments);
router.get('/patient', protect, authorize('patient'), getPatientAppointments);
router.put('/availability', protect, authorize('doctor'), updateAvailability);
router.put('/:id', protect, authorize('doctor'), updateAppointmentStatus);
router.get('/slots/:doctorId', protect, getDoctorSlots);

module.exports = router;
