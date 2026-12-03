const readline = require('readline');
const dotenv = require('dotenv');
const connectDB = require('../config/database');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Admin = require('../models/Admin');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

dotenv.config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => {
    return new Promise((resolve) => {
        rl.question(query, resolve);
    });
};

const showMenu = () => {
    console.log('\n═══════════════════════════════════════════');
    console.log('       DATABASE MANAGEMENT TOOL');
    console.log('═══════════════════════════════════════════');
    console.log('1. View Database Status');
    console.log('2. Create Backup');
    console.log('3. Restore from Backup');
    console.log('4. Reset Admin Password');
    console.log('5. Seed Data (Safe - checks for existing data)');
    console.log('6. Clear ALL Data (⚠️  DANGEROUS!)');
    console.log('7. Exit');
    console.log('═══════════════════════════════════════════\n');
};

const getDBStatus = async () => {
    const patientCount = await Patient.countDocuments();
    const doctorCount = await Doctor.countDocuments();
    const adminCount = await Admin.countDocuments();
    const appointmentCount = await Appointment.countDocuments();
    const prescriptionCount = await Prescription.countDocuments();

    console.log('\n📊 DATABASE STATUS:');
    console.log('─────────────────────────────');
    console.log(`Patients:      ${patientCount}`);
    console.log(`Doctors:       ${doctorCount}`);
    console.log(`Admins:        ${adminCount}`);
    console.log(`Appointments:  ${appointmentCount}`);
    console.log(`Prescriptions: ${prescriptionCount}`);
    console.log('─────────────────────────────');
    console.log(`Total Records: ${patientCount + doctorCount + adminCount + appointmentCount + prescriptionCount}`);

    return { patientCount, doctorCount, adminCount, appointmentCount, prescriptionCount };
};

const createBackup = async () => {
    const BACKUP_DIR = path.join(__dirname, '../backups');
    const DB_NAME = 'dprelation'; // Change if your database name is different

    if (!fs.existsSync(BACKUP_DIR)) {
        fs.mkdirSync(BACKUP_DIR, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0] + '_' + new Date().getTime();
    const backupPath = path.join(BACKUP_DIR, `backup_${timestamp}`);

    console.log('\n📦 Creating backup...');
    console.log(`Location: ${backupPath}`);

    return new Promise((resolve) => {
        const command = `mongodump --db ${DB_NAME} --out "${backupPath}"`;

        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error('\n❌ Backup failed:', error.message);
                console.error('Make sure mongodump is installed and in your PATH');
                console.error('Install from: https://www.mongodb.com/try/download/database-tools');
                resolve(false);
                return;
            }

            console.log('\n✅ Backup completed successfully!');
            console.log(`Backup saved to: ${backupPath}`);
            resolve(true);
        });
    });
};

const listBackups = () => {
    const BACKUP_DIR = path.join(__dirname, '../backups');

    if (!fs.existsSync(BACKUP_DIR)) {
        console.log('\n❌ No backups directory found.');
        return [];
    }

    const backups = fs.readdirSync(BACKUP_DIR)
        .filter(f => f.startsWith('backup_'))
        .sort()
        .reverse();

    if (backups.length === 0) {
        console.log('\n❌ No backups found.');
        return [];
    }

    console.log('\n📚 Available Backups:');
    console.log('─────────────────────────────');
    backups.forEach((backup, index) => {
        const stats = fs.statSync(path.join(BACKUP_DIR, backup));
        console.log(`${index + 1}. ${backup} (${new Date(stats.mtime).toLocaleString()})`);
    });
    console.log('─────────────────────────────');

    return backups;
};

const restoreBackup = async () => {
    const backups = listBackups();

    if (backups.length === 0) {
        return;
    }

    const choice = await question('\nEnter backup number to restore (or 0 to cancel): ');
    const index = parseInt(choice) - 1;

    if (index < 0 || index >= backups.length) {
        console.log('Operation cancelled.');
        return;
    }

    const BACKUP_DIR = path.join(__dirname, '../backups');
    const DB_NAME = 'dprelation';
    const backupPath = path.join(BACKUP_DIR, backups[index], DB_NAME);

    console.log('\n⚠️  WARNING: This will replace all current data with the backup!');
    const confirm = await question('Type "YES" to confirm restoration: ');

    if (confirm !== 'YES') {
        console.log('Restoration cancelled.');
        return;
    }

    console.log('\n📥 Restoring backup...');

    return new Promise((resolve) => {
        const command = `mongorestore --db ${DB_NAME} --drop "${backupPath}"`;

        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error('\n❌ Restore failed:', error.message);
                resolve(false);
                return;
            }

            console.log('\n✅ Database restored successfully!');
            resolve(true);
        });
    });
};

const resetAdminPassword = async () => {
    console.log('\n🔑 Resetting Admin Password...');

    let admin = await Admin.findOne({ email: 'admin@example.com' });

    if (!admin) {
        console.log('Admin not found. Creating new admin...');
        admin = await Admin.create({
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
        });
        console.log('✅ Admin account created!');
    } else {
        admin.password = 'admin123';
        await admin.save();
        console.log('✅ Admin password reset!');
    }

    console.log('\nAdmin Credentials:');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
};

const seedDataSafe = async () => {
    const status = await getDBStatus();
    const totalRecords = status.patientCount + status.doctorCount + status.adminCount;

    if (totalRecords > 0) {
        console.log('\n⚠️  WARNING: Database contains data!');
        console.log('Seeding will ADD to existing data (may cause duplicates).');
        const confirm = await question('\nType "YES" to proceed anyway: ');

        if (confirm !== 'YES') {
            console.log('Seeding cancelled.');
            return;
        }
    }

    console.log('\n🌱 Seeding database...');

    try {
        const bcrypt = require('bcryptjs');

        // Create admin if doesn't exist
        const existingAdmin = await Admin.findOne({ email: 'admin@example.com' });
        if (!existingAdmin) {
            await Admin.create({
                email: 'admin@example.com',
                password: 'admin123',
                role: 'admin',
            });
            console.log('✅ Admin created');
        }

        // Hash passwords for insertMany
        const salt = await bcrypt.genSalt(10);
        const patientPassword = await bcrypt.hash('patient123', salt);
        const doctorPassword = await bcrypt.hash('doctor123', salt);

        // Create sample patients
        const patientEmails = ['john@example.com', 'jane@example.com', 'mike@example.com'];
        for (const email of patientEmails) {
            const exists = await Patient.findOne({ email });
            if (!exists) {
                await Patient.create({
                    name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
                    email,
                    password: patientPassword,
                    age: 30,
                    gender: 'Male',
                    blood_group: 'O+',
                });
            }
        }
        console.log('✅ Sample patients created');

        // Create sample doctors
        const doctorData = [
            { email: 'sarah@example.com', name: 'Dr. Sarah Williams', specialization: 'Cardiologist', license: 'DOC001' },
            { email: 'robert@example.com', name: 'Dr. Robert Brown', specialization: 'Pediatrician', license: 'DOC002' },
        ];

        for (const doc of doctorData) {
            const exists = await Doctor.findOne({ email: doc.email });
            if (!exists) {
                await Doctor.create({
                    name: doc.name,
                    email: doc.email,
                    password: doctorPassword,
                    specialization: doc.specialization,
                    experience: 5,
                    hospital: 'General Hospital',
                    license_id: doc.license,
                    isVerified: true,
                });
            }
        }
        console.log('✅ Sample doctors created');

        console.log('\n✅ Seeding completed!');
        await getDBStatus();
    } catch (error) {
        console.error('❌ Seeding failed:', error.message);
    }
};

const clearAllData = async () => {
    console.log('\n⚠️ ⚠️ ⚠️  DANGER ZONE  ⚠️ ⚠️ ⚠️');
    console.log('This will DELETE ALL DATA from the database!');
    console.log('This action CANNOT be undone!\n');

    await getDBStatus();

    console.log('\n🔴 Are you absolutely sure?');
    const confirm1 = await question('Type "DELETE ALL DATA" to confirm: ');

    if (confirm1 !== 'DELETE ALL DATA') {
        console.log('Operation cancelled. Data is safe.');
        return;
    }

    console.log('\n📦 Creating automatic backup before deletion...');
    const backupSuccess = await createBackup();

    if (!backupSuccess) {
        console.log('\n⚠️  Backup failed but not required for manual tools.');
        const proceed = await question('Continue without backup? Type "YES": ');
        if (proceed !== 'YES') {
            console.log('Operation cancelled.');
            return;
        }
    }

    console.log('\n🗑️  Clearing all data...');

    await Patient.deleteMany();
    await Doctor.deleteMany();
    await Admin.deleteMany();
    await Appointment.deleteMany();
    await Prescription.deleteMany();

    console.log('✅ All data cleared.');
    await getDBStatus();
};

const main = async () => {
    try {
        await connectDB();

        let running = true;

        while (running) {
            showMenu();
            const choice = await question('Select option (1-7): ');

            switch (choice.trim()) {
                case '1':
                    await getDBStatus();
                    break;
                case '2':
                    await createBackup();
                    break;
                case '3':
                    await restoreBackup();
                    break;
                case '4':
                    await resetAdminPassword();
                    break;
                case '5':
                    await seedDataSafe();
                    break;
                case '6':
                    await clearAllData();
                    break;
                case '7':
                    console.log('\nGoodbye! 👋');
                    running = false;
                    break;
                default:
                    console.log('Invalid option. Please try again.');
            }
        }

        rl.close();
        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        rl.close();
        process.exit(1);
    }
};

main();
