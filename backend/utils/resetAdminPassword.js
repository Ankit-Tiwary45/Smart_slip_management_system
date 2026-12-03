const dotenv = require('dotenv');
const connectDB = require('../config/database');
const Admin = require('../models/Admin');

dotenv.config();

const resetAdminPassword = async () => {
    try {
        await connectDB();

        // Check if admin exists
        let admin = await Admin.findOne({ email: 'admin@example.com' });

        if (!admin) {
            console.log('Admin not found. Creating new admin account...');
            admin = await Admin.create({
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin',
            });
            console.log('✅ Admin account created!');
        } else {
            console.log('Admin found. Resetting password...');
            admin.password = 'admin123';
            await admin.save();
            console.log('✅ Admin password reset to: admin123');
        }

        console.log('\nAdmin credentials:');
        console.log('Email: admin@example.com');
        console.log('Password: admin123');

        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

resetAdminPassword();
