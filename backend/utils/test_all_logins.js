const axios = require('axios');

const testLogins = async () => {
    // Test Patient Login
    try {
        console.log('1. Testing PATIENT login...');
        const patientRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'john@example.com',
            password: 'patient123',
            role: 'patient',
        });
        console.log('✅ Patient login SUCCESS');
    } catch (error) {
        console.log('❌ Patient login FAILED:', error.response?.data?.message);
    }

    // Test Doctor Login
    try {
        console.log('\n2. Testing DOCTOR login...');
        const doctorRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'sarah@example.com',
            password: 'doctor123',
            role: 'doctor',
        });
        console.log('✅ Doctor login SUCCESS');
    } catch (error) {
        console.log('❌ Doctor login FAILED:', error.response?.data?.message);
    }

    // Test Admin Login
    try {
        console.log('\n3. Testing ADMIN login...');
        const adminRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
        });
        console.log('✅ Admin login SUCCESS');
        console.log('User:', adminRes.data.user);
    } catch (error) {
        console.log('❌ Admin login FAILED:', error.response?.data?.message);
    }
};

testLogins();
