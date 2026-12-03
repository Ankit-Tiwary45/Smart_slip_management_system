const axios = require('axios');

const testGetAllDoctors = async () => {
    try {
        // Login as patient
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'john@example.com',
            password: 'patient123',
            role: 'patient',
        });

        const token = loginRes.data.token;
        console.log('Logged in as patient. Token:', token);

        // Fetch doctors
        const doctorsRes = await axios.get('http://localhost:5000/api/doctors', {
            headers: { Authorization: `Bearer ${token}` },
        });

        console.log('Doctors fetched successfully:', doctorsRes.data);
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
};

testGetAllDoctors();
