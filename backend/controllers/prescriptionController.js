const Prescription = require('../models/Prescription');
const PDFDocument = require('pdfkit');
const logger = require('../utils/logger');

// @desc    Download prescription as PDF
// @route   GET /api/prescriptions/:id/download
// @access  Private
exports.downloadPrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('patient_id', 'name email age gender blood_group')
      .populate('doctor_id', 'name specialization hospital license_id');

    if (!prescription) {
      return res.status(404).json({
        success: false,
        message: 'Prescription not found',
      });
    }

    // Check authorization
    if (
      req.user.role === 'patient' &&
      prescription.patient_id._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    if (
      req.user.role === 'doctor' &&
      prescription.doctor_id._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized',
      });
    }

    // Create PDF
    const doc = new PDFDocument({ margin: 50 });
    const filename = `prescription-${prescription._id}.pdf`;

    res.setHeader('Content-disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-type', 'application/pdf');

    doc.pipe(res);

    // Header
    doc.fontSize(20).text('Digital Prescription', { align: 'center' });
    doc.moveDown();

    // Patient Info
    doc.fontSize(14).text('Patient Information:', { underline: true });
    doc.fontSize(12);
    doc.text(`Name: ${prescription.patient_id.name}`);
    doc.text(`Email: ${prescription.patient_id.email}`);
    doc.text(`Age: ${prescription.patient_id.age}`);
    doc.text(`Gender: ${prescription.patient_id.gender}`);
    if (prescription.patient_id.blood_group) {
      doc.text(`Blood Group: ${prescription.patient_id.blood_group}`);
    }
    doc.moveDown();

    // Doctor Info
    doc.fontSize(14).text('Doctor Information:', { underline: true });
    doc.fontSize(12);
    doc.text(`Name: Dr. ${prescription.doctor_id.name}`);
    doc.text(`Specialization: ${prescription.doctor_id.specialization}`);
    doc.text(`Hospital: ${prescription.doctor_id.hospital}`);
    doc.text(`License ID: ${prescription.doctor_id.license_id}`);
    doc.moveDown();

    // Prescription Details
    doc.fontSize(14).text('Prescription Details:', { underline: true });
    doc.fontSize(12);
    doc.text(`Date: ${new Date(prescription.date).toLocaleDateString()}`);
    doc.text(`Disease: ${prescription.disease}`);
    doc.moveDown();

    // Medicines
    doc.fontSize(14).text('Medicines:', { underline: true });
    prescription.medicines.forEach((medicine, index) => {
      doc.fontSize(12);
      doc.text(`${index + 1}. ${medicine.name}`);
      doc.text(`   Dosage: ${medicine.dosage}`);
      doc.text(`   Frequency: ${medicine.frequency}`);
      doc.text(`   Duration: ${medicine.duration}`);
      doc.moveDown(0.5);
    });

    // Notes
    if (prescription.notes) {
      doc.moveDown();
      doc.fontSize(14).text('Doctor Notes:', { underline: true });
      doc.fontSize(12).text(prescription.notes);
    }

    // QR Code note
    if (prescription.qrCode) {
      doc.moveDown();
      doc.fontSize(10).text('QR Code available for verification', { align: 'center' });
    }

    doc.end();
  } catch (error) {
    logger.error(`Download Prescription Error: ${error.message}`);
    next(error);
  }
};

