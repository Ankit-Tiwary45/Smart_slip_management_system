const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

const BACKUP_DIR = path.join(__dirname, '../backups');
const DB_NAME = 'dprelation'; // Change this to your actual database name

// Create backups directory if it doesn't exist
if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupPath = path.join(BACKUP_DIR, `backup_${timestamp}`);

console.log('Creating database backup...');
console.log('Backup location:', backupPath);

// Use mongodump to create backup
const command = `mongodump --db ${DB_NAME} --out "${backupPath}"`;

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error('Backup failed:', error.message);
    console.error('Make sure mongodump is installed and in your PATH');
    return;
  }

  if (stderr) {
    console.error('Backup stderr:', stderr);
  }

  console.log('✅ Backup completed successfully!');
  console.log('Backup saved to:', backupPath);
  console.log('\nTo restore this backup, run:');
  console.log(`mongorestore --db ${DB_NAME} "${path.join(backupPath, DB_NAME)}"`);
});
