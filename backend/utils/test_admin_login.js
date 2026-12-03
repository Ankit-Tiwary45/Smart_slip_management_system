const dotenv = require('dotenv');
const connectDB = require('../config/database');
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');
const axios = require('axios');

dotenv.config();

const testAdminLogin = async () => {
    try {
        // Connect to database
        await connectDB();

        // Check if admin exists in database
        const admin = await Admin.findOne({ email: 'admin@example.com' }).select('+password');

        if (!admin) {
            console.log('❌ Admin not found in database!');
            console.log('Creating admin account...');

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);

            const newAdmin = await Admin.create({
                email: 'admin@example.com',
                password: hashedPassword,
                role: 'admin',
            });

            console.log('✅ Admin account created:', newAdmin.email);
        } else {
            console.log('✅ Admin found in database:', admin.email);
            console.log('Admin details:', {
                email: admin.email,
                role: admin.role,
                isActive: admin.isActive,
                hasPassword: !!admin.password,
            });

            // Test password match
            const isMatch = await admin.matchPassword('admin123');
            console.log('Password match result:', isMatch);

            // Manual bcrypt comparison
            const manualMatch = await bcrypt.compare('admin123', admin.password);
            console.log('Manual bcrypt comparison:', manualMatch);
        }

        // Test API login
        console.log('\nTesting API login...');
        try {
            const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin',
            });

            console.log('✅ Admin API login successful!');
            console.log('Token:', loginRes.data.token);
            console.log('User:', loginRes.data.user);
        } catch (apiError) {
            console.log('❌ Admin API login failed:', apiError.response?.data || apiError.message);
        }

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

testAdminLogin();
