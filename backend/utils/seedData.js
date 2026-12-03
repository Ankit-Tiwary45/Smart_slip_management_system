const dotenv = require('dotenv');
const connectDB = require('../config/database');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Admin = require('../models/Admin');
const Prescription = require('../models/Prescription');
const bcrypt = require('bcryptjs');

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await Patient.deleteMany();
    await Doctor.deleteMany();
    await Admin.deleteMany();
    await Prescription.deleteMany();

    console.log('Data cleared...');

    // Create Admin using create() - triggers pre-save hook for hashing
    const admin = await Admin.create({
      email: 'admin@example.com',
      password: 'admin123',  // Will be hashed by pre-save hook
      role: 'admin',
    });
    console.log('Admin created:', admin.email);

    // Hash passwords for insertMany (insertMany bypasses pre-save hooks)
    const salt = await bcrypt.genSalt(10);
    const patientPassword = await bcrypt.hash('patient123', salt);
    const doctorPassword = await bcrypt.hash('doctor123', salt);

    // Create Patients using insertMany
    const patients = await Patient.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: patientPassword,
        age: 35,
        gender: 'Male',
        blood_group: 'O+',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: patientPassword,
        age: 28,
        gender: 'Female',
        blood_group: 'A+',
      },
      {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        password: patientPassword,
        age: 42,
        gender: 'Male',
        blood_group: 'B+',
      },
    ]);
    console.log(`${patients.length} patients created`);

    // Create Doctors using insertMany
    const doctors = await Doctor.insertMany([
      {
        name: 'Dr. Sarah Williams',
        email: 'sarah@example.com',
        password: doctorPassword,
        specialization: 'Cardiologist',
        experience: 10,
        hospital: 'City General Hospital',
        license_id: 'DOC001',
        isVerified: true,
      },
      {
        name: 'Dr. Robert Brown',
        email: 'robert@example.com',
        password: doctorPassword,
        specialization: 'Pediatrician',
        experience: 8,
        hospital: 'Children Hospital',
        license_id: 'DOC002',
        isVerified: true,
      },
      {
        name: 'Dr. Emily Davis',
        email: 'emily@example.com',
        password: doctorPassword,
        specialization: 'Dermatologist',
        experience: 5,
        hospital: 'Skin Care Clinic',
        license_id: 'DOC003',
        isVerified: false,
      },
    ]);
    console.log(`${doctors.length} doctors created`);

    // Create Prescriptions
    const prescriptions = await Prescription.insertMany([
      {
        patient_id: patients[0]._id,
        doctor_id: doctors[0]._id,
        disease: 'Hypertension',
        medicines: [
          {
            name: 'Amlodipine',
            dosage: '5mg',
            frequency: 'Once daily',
            duration: '30 days',
          },
          {
            name: 'Lisinopril',
            dosage: '10mg',
            frequency: 'Once daily',
            duration: '30 days',
          },
        ],
        notes: 'Monitor blood pressure regularly. Follow up in 2 weeks.',
        date: new Date(),
      },
      {
        patient_id: patients[1]._id,
        doctor_id: doctors[1]._id,
        disease: 'Common Cold',
        medicines: [
          {
            name: 'Paracetamol',
            dosage: '500mg',
            frequency: 'Every 6 hours',
            duration: '5 days',
          },
        ],
        notes: 'Rest and stay hydrated.',
        date: new Date(),
      },
      {
        patient_id: patients[0]._id,
        doctor_id: doctors[0]._id,
        disease: 'Diabetes Type 2',
        medicines: [
          {
            name: 'Metformin',
            dosage: '500mg',
            frequency: 'Twice daily',
            duration: '90 days',
          },
        ],
        notes: 'Monitor blood sugar levels. Maintain diet.',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      },
    ]);
    console.log(`${prescriptions.length} prescriptions created`);

    console.log('Seed data created successfully!');
    console.log('\nLogin Credentials:');
    console.log('Admin: admin@example.com / admin123');
    console.log('Patient: john@example.com / patient123');
    console.log('Doctor: sarah@example.com / doctor123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

