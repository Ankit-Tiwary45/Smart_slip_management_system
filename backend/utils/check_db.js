const dotenv = require('dotenv');
const connectDB = require('../config/database');
const Admin = require('../models/Admin');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

dotenv.config();

const checkDatabase = async () => {
    try {
        await connectDB();

        console.log('=== DATABASE CHECK ===\n');

        // Count documents
        const adminCount = await Admin.countDocuments();
        const patientCount = await Patient.countDocuments();
        const doctorCount = await Doctor.countDocuments();

        console.log('Document counts:');
        console.log('Admins:', adminCount);
        console.log('Patients:', patientCount);
        console.log('Doctors:', doctorCount);
        console.log('');

        // List all admins
        const admins = await Admin.find({}).select('+password');
        console.log('Admin accounts:');
        admins.forEach(admin => {
            console.log({
                email: admin.email,
                role: admin.role,
                hasPassword: !!admin.password,
                passwordLength: admin.password?.length || 0,
            });
        });

        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

checkDatabase();
