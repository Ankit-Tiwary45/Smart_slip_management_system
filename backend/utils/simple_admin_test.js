const axios = require('axios');

const testAdminLogin = async () => {
    try {
        console.log('Testing admin login...');

        const response = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
        });

        if (response.data.success) {
            console.log('✅ SUCCESS! Admin login works!');
            console.log('User:', response.data.user);
            console.log('Token received:', response.data.token ? 'Yes' : 'No');
        }
    } catch (error) {
        console.log('❌ FAILED!');
        console.log('Status:', error.response?.status);
        console.log('Message:', error.response?.data?.message);
    }
};

testAdminLogin();
