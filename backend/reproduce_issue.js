const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

const run = async () => {
    console.log('Checking Doctor model defaults...');

    const defaultValue = Doctor.schema.path('isVerified').defaultValue;
    console.log('Schema default value for isVerified:', defaultValue);

    const doc = new Doctor({
        name: 'Test',
        email: 'test@test.com',
        password: 'password',
        specialization: 'Spec',
        experience: 1,
        hospital: 'Hosp',
        license_id: 'LIC123'
    });

    console.log('New Doctor instance isVerified:', doc.isVerified);

    if (doc.isVerified === true) {
        console.log('ISSUE REPRODUCED: Doctor instance is verified by default!');
    } else {
        console.log('Doctor instance is NOT verified by default.');
    }
};

run();
