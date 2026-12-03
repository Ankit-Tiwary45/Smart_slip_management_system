const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private (Patient)
exports.bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, timeSlot, reason } = req.body;

        const doctor = await Doctor.findById(doctorId);
        if (!doctor) {
            return res.status(404).json({ success: false, message: 'Doctor not found' });
        }

        // Check if slot is already booked
        const existingAppointment = await Appointment.findOne({
            doctor: doctorId,
            date: new Date(date),
            timeSlot,
            status: { $ne: 'cancelled' },
        });

        if (existingAppointment) {
            return res.status(400).json({ success: false, message: 'Slot already booked' });
        }

        const appointment = await Appointment.create({
            doctor: doctorId,
            patient: req.user.id,
            date: new Date(date),
            timeSlot,
            reason,
        });

        res.status(201).json({
            success: true,
            data: appointment,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get appointments for a doctor
// @route   GET /api/appointments/doctor
// @access  Private (Doctor)
exports.getDoctorAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ doctor: req.user.id })
            .populate('patient', 'name email age gender')
            .sort({ date: 1, timeSlot: 1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get appointments for a patient
// @route   GET /api/appointments/patient
// @access  Private (Patient)
exports.getPatientAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ patient: req.user.id })
            .populate('doctor', 'name specialization hospital')
            .sort({ date: 1, timeSlot: 1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private (Doctor)
exports.updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ success: false, message: 'Appointment not found' });
        }

        // Make sure user is the doctor of the appointment
        if (appointment.doctor.toString() !== req.user.id) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        appointment.status = status;
        await appointment.save();

        res.status(200).json({
            success: true,
            data: appointment,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get doctor slots
// @route   GET /api/appointments/slots/:doctorId
// @access  Private
exports.getDoctorSlots = async (req, res) => {
    try {
        const { date } = req.query;
        const doctor = await Doctor.findById(req.params.doctorId);

        if (!doctor) {
            return res.status(404).json({ success: false, message: 'Doctor not found' });
        }

        const selectedDate = new Date(date);
        const dayName = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });

        if (!doctor.availability.days.includes(dayName)) {
            return res.status(200).json({ success: true, data: [] }); // Doctor not working on this day
        }

        const { timeStart, timeEnd, lunchStart, lunchEnd } = doctor.availability;

        // Helper to convert time string to minutes
        const toMinutes = (time) => {
            const [h, m] = time.split(':').map(Number);
            return h * 60 + m;
        };

        // Helper to convert minutes to time string
        const toTime = (minutes) => {
            const h = Math.floor(minutes / 60);
            const m = minutes % 60;
            return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
        };

        const start = toMinutes(timeStart);
        const end = toMinutes(timeEnd);
        const lStart = toMinutes(lunchStart);
        const lEnd = toMinutes(lunchEnd);
        const slotDuration = 30; // 30 minutes slots

        let slots = [];
        for (let time = start; time < end; time += slotDuration) {
            // Skip lunch time
            if (time >= lStart && time < lEnd) continue;

            const slotTime = toTime(time);
            slots.push(slotTime);
        }

        // Filter out booked slots
        const bookedAppointments = await Appointment.find({
            doctor: req.params.doctorId,
            date: selectedDate,
            status: { $ne: 'cancelled' },
        });

        const bookedSlots = bookedAppointments.map((appt) => appt.timeSlot);
        const availableSlots = slots.filter((slot) => !bookedSlots.includes(slot));

        res.status(200).json({
            success: true,
            data: availableSlots,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update doctor availability
// @route   PUT /api/appointments/availability
// @access  Private (Doctor)
exports.updateAvailability = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.user.id);

        if (!doctor) {
            return res.status(404).json({ success: false, message: 'Doctor not found' });
        }

        // Initialize availability if it doesn't exist (for backward compatibility)
        if (!doctor.availability) {
            doctor.availability = {
                days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                timeStart: '09:00',
                timeEnd: '17:00',
                lunchStart: '13:00',
                lunchEnd: '14:00'
            };
        }

        // Update availability fields individually (required for Mongoose subdocuments)
        if (req.body.days !== undefined) doctor.availability.days = req.body.days;
        if (req.body.timeStart !== undefined) doctor.availability.timeStart = req.body.timeStart;
        if (req.body.timeEnd !== undefined) doctor.availability.timeEnd = req.body.timeEnd;
        if (req.body.lunchStart !== undefined) doctor.availability.lunchStart = req.body.lunchStart;
        if (req.body.lunchEnd !== undefined) doctor.availability.lunchEnd = req.body.lunchEnd;

        // Mark the subdocument as modified
        doctor.markModified('availability');
        await doctor.save();

        res.status(200).json({
            success: true,
            data: doctor.availability
        });
    } catch (error) {
        console.error('Update Availability Error:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};
