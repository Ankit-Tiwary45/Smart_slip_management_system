const dotenv = require('dotenv');
const connectDB = require('../config/database');
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

dotenv.config();

const debugAdmin = async () => {
    try {
        await connectDB();

        // Get admin with password
        const admin = await Admin.findOne({ email: 'admin@example.com' }).select('+password');

        if (!admin) {
            console.log('❌ No admin found!');
            process.exit(1);
        }

        console.log('Admin found:');
        console.log('Email:', admin.email);
        console.log('Role:', admin.role);
        console.log('Password hash:', admin.password);
        console.log('Password hash length:', admin.password.length);
        console.log('');

        // Test password matching
        console.log('Testing password "admin123":');
        const match1 = await admin.matchPassword('admin123');
        console.log('matchPassword result:', match1);

        const match2 = await bcrypt.compare('admin123', admin.password);
        console.log('bcrypt.compare result:', match2);

        // Check if password starts with bcrypt hash format
        console.log('');
        console.log('Password starts with $2a$ or $2b$:', admin.password.startsWith('$2'));

        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

debugAdmin();
