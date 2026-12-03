const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema(
  {
    patient_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: true,
    },
    doctor_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: true,
    },
    disease: {
      type: String,
      required: [true, 'Please provide disease name'],
      trim: true,
    },
    medicines: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },
        dosage: {
          type: String,
          required: true,
          trim: true,
        },
        frequency: {
          type: String,
          required: true,
          trim: true,
        },
        duration: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],
    notes: {
      type: String,
      trim: true,
    },
    attachments: [
      {
        name: String,
        url: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    date: {
      type: Date,
      default: Date.now,
    },
    qrCode: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
prescriptionSchema.index({ patient_id: 1, date: -1 });
prescriptionSchema.index({ doctor_id: 1, date: -1 });

module.exports = mongoose.model('Prescription', prescriptionSchema);

