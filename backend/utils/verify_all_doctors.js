const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Doctor = require('../models/Doctor');

dotenv.config();

const verifyDoctors = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        const result = await Doctor.updateMany(
            {},
            { $set: { isVerified: true, isActive: true } }
        );

        console.log(`Updated ${result.modifiedCount} doctors to verified status.`);
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

verifyDoctors();
