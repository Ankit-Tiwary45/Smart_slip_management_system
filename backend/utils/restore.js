const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const readline = require('readline');

const BACKUP_DIR = path.join(__dirname, '../backups');
const DB_NAME = 'dprelation'; // Change this to match your database name

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
};

const listBackups = () => {
  if (!fs.existsSync(BACKUP_DIR)) {
    console.log('❌ No backups directory found.');
    console.log('Create a backup first using: node utils/backup.js');
    return [];
  }

  const backups = fs.readdirSync(BACKUP_DIR)
    .filter(f => f.startsWith('backup_'))
    .sort()
    .reverse(); // Most recent first

  if (backups.length === 0) {
    console.log('❌ No backups found.');
    console.log('Create a backup first using: node utils/backup.js');
    return [];
  }

  console.log('\n📚 Available Backups:');
  console.log('═══════════════════════════════════════════');
  backups.forEach((backup, index) => {
    const backupFullPath = path.join(BACKUP_DIR, backup);
    const stats = fs.statSync(backupFullPath);
    const date = new Date(stats.mtime);
    console.log(`${index + 1}. ${backup}`);
    console.log(`   Created: ${date.toLocaleString()}`);
    console.log(`   Size: ${(stats.size / 1024).toFixed(2)} KB`);
    console.log('───────────────────────────────────────────');
  });

  return backups;
};

const restoreBackup = async () => {
  console.log('\n🔄 DATABASE RESTORE UTILITY');
  console.log('═══════════════════════════════════════════\n');

  const backups = listBackups();

  if (backups.length === 0) {
    rl.close();
    process.exit(1);
  }

  const choice = await question('\nEnter backup number to restore (or 0 to cancel): ');
  const index = parseInt(choice) - 1;

  if (index < 0 || index >= backups.length) {
    console.log('Operation cancelled.');
    rl.close();
    process.exit(0);
  }

  const selectedBackup = backups[index];
  const backupPath = path.join(BACKUP_DIR, selectedBackup, DB_NAME);

  console.log(`\n⚠️  WARNING: This will REPLACE all current database data!`);
  console.log(`Restoring from: ${selectedBackup}`);
  const confirm = await question('\nType "YES" to confirm restoration: ');

  if (confirm !== 'YES') {
    console.log('Restoration cancelled. No changes made.');
    rl.close();
    process.exit(0);
  }

  console.log('\n📥 Restoring database...');
  console.log('Please wait...\n');

  // --drop flag will drop collections before restoring
  const command = `mongorestore --db ${DB_NAME} --drop "${backupPath}"`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('❌ Restore failed:', error.message);
      console.error('\nMake sure:');
      console.error('1. mongorestore is installed and in your PATH');
      console.error('2. MongoDB is running');
      console.error('3. The backup directory exists and is valid');
      console.error('\nInstall MongoDB tools from: https://www.mongodb.com/try/download/database-tools');
      rl.close();
      process.exit(1);
    }

    if (stderr) {
      console.log('Restore output:', stderr);
    }

    console.log('✅ Database restored successfully!');
    console.log(`\nRestored from: ${selectedBackup}`);
    console.log('Your database has been reverted to this backup.\n');

    rl.close();
    process.exit(0);
  });
};

restoreBackup();
