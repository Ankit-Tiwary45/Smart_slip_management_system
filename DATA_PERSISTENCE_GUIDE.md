# Data Persistence Guide - Preventing Data Loss

## Understanding Data Storage

### How MongoDB Stores Data

**Good News:** MongoDB stores data on **disk**, not in memory. This means:
- ✅ Data persists even when server restarts
- ✅ Data persists even when MongoDB service stops
- ✅ Data is saved to files on your hard drive

### When Data Can Be Lost

Data might be lost only in these scenarios:
1. **Development with in-memory database** (not default)
2. **Database files are deleted manually**
3. **Using MongoDB Atlas free tier** and exceeding limits
4. **Disk failure** (rare, but possible)

---

## Solutions to Ensure Data Persistence

### Solution 1: Verify MongoDB Storage Path

MongoDB stores data in a specific directory. Check where your data is stored:

#### For Local MongoDB (Windows):
```
C:\Program Files\MongoDB\Server\<version>\data\db
```

#### For Local MongoDB (Mac/Linux):
```
/var/lib/mongodb
```

#### Check Your MongoDB Data Directory:
1. Open MongoDB Compass or command line
2. Check MongoDB configuration file
3. Look for `dbPath` setting

---

### Solution 2: Use MongoDB Atlas (Cloud - Recommended)

**Best Solution for Production:**

MongoDB Atlas stores data in the cloud, so:
- ✅ Data never lost (99.99% uptime SLA)
- ✅ Automatic backups
- ✅ Data replicated across multiple servers
- ✅ Free tier available (512MB)

**Setup MongoDB Atlas:**

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster (M0 - Free tier)
4. Get connection string
5. Update `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/digital-prescription?retryWrites=true&w=majority
   ```

**Benefits:**
- Data stored in cloud (never lost)
- Automatic backups
- Can access from anywhere
- Production-ready

---

### Solution 3: Configure Local MongoDB Properly

#### For Windows (MongoDB as Service):

1. **Install MongoDB as Windows Service:**
   ```bash
   # MongoDB installs as service automatically
   # Check if running:
   services.msc
   # Look for "MongoDB Server"
   ```

2. **Verify Data Directory:**
   - Default: `C:\data\db`
   - Or check MongoDB config: `C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg`

3. **Ensure Service Auto-Starts:**
   - Open Services (services.msc)
   - Find "MongoDB Server"
   - Set "Startup type" to "Automatic"

#### For Mac/Linux:

1. **Check MongoDB is running as service:**
   ```bash
   sudo systemctl status mongod
   ```

2. **Enable auto-start:**
   ```bash
   sudo systemctl enable mongod
   ```

3. **Verify data directory:**
   ```bash
   # Check config
   cat /etc/mongod.conf
   # Look for dbPath
   ```

---

### Solution 4: Regular Database Backups

Create backup scripts to save your data regularly:

#### Backup Script (Windows - PowerShell):

Create `backend/utils/backup.js`:
```javascript
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

const backupDir = path.join(__dirname, '../../backups');
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupPath = path.join(backupDir, `backup-${timestamp}`);

// Create backup directory if it doesn't exist
if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

// MongoDB backup command
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-prescription';
const dbName = 'digital-prescription';

let command;
if (mongoUri.includes('mongodb+srv')) {
  // MongoDB Atlas - use mongodump with connection string
  command = `mongodump --uri="${mongoUri}" --out="${backupPath}"`;
} else {
  // Local MongoDB
  command = `mongodump --db="${dbName}" --out="${backupPath}"`;
}

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`Backup error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`Backup stderr: ${stderr}`);
    return;
  }
  console.log(`Backup successful: ${backupPath}`);
  console.log(stdout);
});
```

#### Restore Script:

Create `backend/utils/restore.js`:
```javascript
const { exec } = require('child_process');
const path = require('path');

// Get backup path from command line argument
const backupPath = process.argv[2];

if (!backupPath) {
  console.error('Usage: node restore.js <backup-path>');
  process.exit(1);
}

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-prescription';
const dbName = 'digital-prescription';

let command;
if (mongoUri.includes('mongodb+srv')) {
  command = `mongorestore --uri="${mongoUri}" "${backupPath}"`;
} else {
  command = `mongorestore --db="${dbName}" "${backupPath}"`;
}

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`Restore error: ${error.message}`);
    return;
  }
  console.log('Restore successful!');
  console.log(stdout);
});
```

#### Add to package.json:

```json
{
  "scripts": {
    "backup": "node utils/backup.js",
    "restore": "node utils/restore.js"
  }
}
```

---

### Solution 5: Environment-Specific Configuration

#### Development (Local MongoDB):
```env
MONGODB_URI=mongodb://localhost:27017/digital-prescription
```

#### Production (MongoDB Atlas):
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/digital-prescription?retryWrites=true&w=majority
```

---

## Best Practices

### 1. Use MongoDB Atlas for Production
- ✅ Data stored in cloud
- ✅ Automatic backups
- ✅ High availability
- ✅ Free tier available

### 2. Regular Backups
- ✅ Daily automated backups
- ✅ Store backups in cloud (Google Drive, Dropbox, etc.)
- ✅ Test restore process regularly

### 3. Monitor Database
- ✅ Check database size
- ✅ Monitor connection status
- ✅ Set up alerts for issues

### 4. Version Control
- ✅ Keep `.env` files secure (don't commit)
- ✅ Document database changes
- ✅ Use migrations for schema changes

---

## Quick Checklist

- [ ] MongoDB is installed and running as service
- [ ] Data directory is on persistent storage (not temp folder)
- [ ] MongoDB service auto-starts on boot
- [ ] Using MongoDB Atlas for production
- [ ] Backup script created and tested
- [ ] `.env` file has correct MongoDB URI
- [ ] Database connection verified

---

## Troubleshooting

### Issue: Data Lost After Server Restart

**Check:**
1. Is MongoDB running as a service?
2. Is data directory on persistent storage?
3. Are you using in-memory database (shouldn't be)?

**Solution:**
- Install MongoDB as Windows Service
- Verify data directory path
- Use MongoDB Atlas for cloud storage

### Issue: Can't Find Data After Restart

**Check:**
1. MongoDB service is running
2. Connection string is correct
3. Database name matches

**Solution:**
- Check MongoDB logs
- Verify connection string in `.env`
- Check database name in connection

---

## Recommended Setup

### For Development:
- Local MongoDB (if you want)
- Or MongoDB Atlas free tier

### For Production:
- **MongoDB Atlas** (Highly Recommended)
- Automatic backups enabled
- Multi-region replication
- Monitoring enabled

---

## Summary

**Data Persistence is Automatic with MongoDB:**
- ✅ Data stored on disk (not memory)
- ✅ Survives server restarts
- ✅ Survives MongoDB service restarts

**To Ensure Maximum Safety:**
1. Use MongoDB Atlas (cloud storage)
2. Set up regular backups
3. Monitor database health
4. Test restore process

**Your data is safe!** MongoDB is designed for data persistence. Just make sure:
- MongoDB is running as a service
- Data directory is on persistent storage
- Or use MongoDB Atlas (best option)

---

## Next Steps

1. **Verify your setup:**
   - Check if MongoDB is running as service
   - Verify data directory location

2. **Consider MongoDB Atlas:**
   - Sign up for free account
   - Create cluster
   - Update connection string

3. **Set up backups:**
   - Create backup script
   - Schedule regular backups
   - Test restore process

**Your data will persist!** 🎉

