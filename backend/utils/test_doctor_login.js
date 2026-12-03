const axios = require('axios');

const testDoctorLogin = async () => {
    try {
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'sarah@example.com',
            password: 'doctor123',
            role: 'doctor',
        });

        console.log('Doctor login successful. Token:', loginRes.data.token);

        const updateRes = await axios.put(
            'http://localhost:5000/api/appointments/availability',
            {
                days: ['Monday', 'Wednesday', 'Friday'],
                timeStart: '10:00',
                timeEnd: '16:00',
                lunchStart: '13:00',
                lunchEnd: '14:00',
            },
            {
                headers: { Authorization: `Bearer ${loginRes.data.token}` },
            }
        );

        console.log('Availability updated successfully:', updateRes.data);
    } catch (error) {
        console.error('Doctor login failed:', error.response ? error.response.data : error.message);
    }
};

testDoctorLogin();
