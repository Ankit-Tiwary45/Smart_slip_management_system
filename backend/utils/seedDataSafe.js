const dotenv = require('dotenv');
const connectDB = require('../config/database');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Admin = require('../models/Admin');
const Prescription = require('../models/Prescription');
const bcrypt = require('bcryptjs');

dotenv.config();
connectDB();

const seedDataSafe = async () => {
    try {
        // Check if data already exists
        const patientCount = await Patient.countDocuments();
        const doctorCount = await Doctor.countDocuments();
        const adminCount = await Admin.countDocuments();

        console.log('Current database state:');
        console.log(`Patients: ${patientCount}`);
        console.log(`Doctors: ${doctorCount}`);
        console.log(`Admins: ${adminCount}`);

        if (patientCount > 0 || doctorCount > 0 || adminCount > 0) {
            console.log('\n⚠️  WARNING: Database already contains data!');
            console.log('This script will DELETE ALL existing data.');
            console.log('\nTo prevent accidental data loss, this script is now exiting.');
            console.log('If you really want to reset the database, please:');
            console.log('1. Manually delete the data from MongoDB Compass or shell');
            console.log('2. Or use the original seedData.js script with caution');
            process.exit(1);
        }

        // Only proceed if database is empty
        console.log('\nDatabase is empty. Proceeding with seed data...');

        // Create Admin using create() - triggers pre-save hook for hashing
        const admin = await Admin.create({
            email: 'admin@example.com',
            password: 'admin123',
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

seedDataSafe();
