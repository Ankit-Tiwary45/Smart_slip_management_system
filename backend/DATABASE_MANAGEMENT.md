# Database Management Guide

## 🎯 Quick Start - Keep Your Data Safe!

### The ONE Tool You Need: Database Manager

```bash
npm run db:manager
```

This interactive tool provides a **safe menu** for all database operations:
- ✅ View database status
- ✅ Create backups
- ✅ Restore from backup
- ✅ Reset admin password
- ✅ Seed data safely
- ✅ Clear all data (with warnings)

---

## 📋 Available Commands

### Database Manager (RECOMMENDED)
```bash
npm run db:manager
```
Interactive menu for all database operations with safety checks.

### Backup Database
```bash
npm run db:backup
```
**When to use:** Before any risky operation, or regularly (daily/weekly)

Creates a timestamped backup in `backend/backups/` directory.

### Restore Database
```bash
npm run db:restore
```
**When to use:** To recover from accidental data loss

Shows list of available backups and lets you choose which to restore.

### Reset Admin Password
```bash
npm run admin:reset
```
**When to use:** When admin can't login

Resets admin password to `admin123` **WITHOUT** affecting other data.

### Safe Seed Data
```bash
npm run seed:safe
```
**When to use:** Initial setup on empty database

Checks if database has data first and warns before proceeding.

### ⚠️ DANGEROUS: Original Seed Script
```bash
npm run seed
```
**⚠️ WARNING:** Deletes ALL data before seeding!  
**DO NOT USE** if you have real data you want to keep!

---

## 🛡️ Data Safety Best Practices

### 1. **Regular Backups**

Create a backup before:
- Running any database scripts
- Making major changes
- Testing new features
- End of each development session

```bash
# Quick backup
npm run db:backup
```

### 2. **Use Database Manager for Everything**

Instead of running individual scripts, use the interactive manager:

```bash
npm run db:manager
```

It will:
- ✅ Show confirmations before destructive operations
- ✅ Create automatic backups before clearing data
- ✅ Display database status
- ✅ Prevent accidental data loss

### 3. **Never Use `npm run seed` on Active Database**

The original seed script (`npm run seed`) **DELETES ALL DATA** first!

Instead use:
- `npm run seed:safe` - Checks for existing data first
- `npm run db:manager` - Full safety with menu options

### 4. **Keep Backups Directory Safe**

Your backups are stored in:
```
backend/backups/
```

- ✅ Don't delete this directory
- ✅ Consider backing it up to cloud storage
- ❌ Don't commit to git (already in .gitignore)

---

## 🔧 Common Scenarios

### Scenario 1: "I accidentally deleted my data!"

```bash
# 1. Check available backups
npm run db:restore

# 2. Select the most recent backup
# 3. Confirm restoration
# 4. Your data is back! ✅
```

### Scenario 2: "Admin can't login"

```bash
# Quick fix - only resets admin password
npm run admin:reset
```

### Scenario 3: "I want to add test data to my existing database"

```bash
# Use the database manager
npm run db:manager

# Select option 5 (Seed Data)
# It will warn you about existing data
# Confirm if you want to proceed
```

### Scenario 4: "I want to completely reset my database"

```bash
# Use the database manager
npm run db:manager

# Select option 2 (Create Backup) first!
# Then select option 6 (Clear ALL Data)
# It will auto-backup before clearing
# Then you can seed fresh data with option 5
```

### Scenario 5: "Daily backup routine"

```bash
# Create a backup
npm run db:backup

# Backups are automatic, named with timestamps
# Keep last 5-10 backups, delete older ones
```

---

## 📦 Backup and Restore Details

### Backup Format

Backups use MongoDB's `mongodump` format:
```
backups/
  backup_2025-11-24_1234567890/
    dprelation/
      patients.bson
      doctors.bson
      admins.bson
      appointments.bson
      prescriptions.bson
```

### Requirements

You need MongoDB Database Tools installed:
- Windows: Download from [MongoDB Database Tools](https://www.mongodb.com/try/download/database-tools)
- Mac: `brew install mongodb-database-tools`
- Linux: `sudo apt install mongodb-database-tools`

### Manual Backup (Alternative)

If `mongodump` is not available, you can use MongoDB Compass:
1. Open MongoDB Compass
2. Connect to your database
3. Use Export Collection feature for each collection

---

## 🚫 What NOT to Do

❌ **DON'T** run `npm run seed` on a database with real data  
❌ **DON'T** delete the `backups/` directory  
❌ **DON'T** run scripts without reading their warnings  
❌ **DON'T** skip backups before risky operations  

---

## ✅ What TO Do

✅ **USE** `npm run db:manager` for all database operations  
✅ **CREATE** backups regularly  
✅ **READ** all confirmation prompts carefully  
✅ **TEST** in a separate database when experimenting  

---

## 🆘 Emergency Recovery

If you lost data and don't have a backup:

1. **Stop immediately** - Don't run any more scripts
2. Check `backups/` directory - Maybe auto-backup exists
3. Ask team members if they have recent backups
4. Check if you're using MongoDB Atlas - It has automatic backups
5. As last resort, re-register users manually

### Prevent Future Issues

1. Set up automatic daily backups
2. Use MongoDB Atlas (free tier includes automatic backups)
3. Always use `npm run db:manager` for database operations
4. Keep local backups and cloud backups

---

## 📞 Need Help?

- Database Manager: Shows status and available operations
- Check `utils/` directory for individual scripts
- Read script confirmation messages carefully
- When in doubt, create a backup first!

---

## 🎓 Understanding Database Scripts

| Script | Safe? | Purpose | Data Loss Risk |
|--------|-------|---------|----------------|
| `npm run db:manager` | ✅ Yes | Interactive menu with confirmations | Low (has warnings) |
| `npm run db:backup` | ✅ Yes | Create backup | None |
| `npm run db:restore` | ⚠️ Careful | Restore from backup | Overwrites current data |
| `npm run admin:reset` | ✅ Yes | Reset admin password only | None |
| `npm run seed:safe` | ⚠️ Careful | Add seed data | None (but warns) |
| `npm run seed` | ❌ Dangerous | Delete all + seed | **HIGH - Deletes everything!** |

---

## 💡 Pro Tips

1. **Backup before experimenting**
   ```bash
   npm run db:backup && npm run db:manager
   ```

2. **Check what's in your database**
   ```bash
   npm run db:manager
   # Select option 1 (View Database Status)
   ```

3. **Weekly backup routine**
   - Create a backup every Friday
   - Keep backups organized by week
   - Delete backups older than 1 month

4. **Use MongoDB Atlas for production**
   - Free tier available
   - Automatic backups included
   - Point-in-time recovery
   - No manual backup needed

---

Remember: **When in doubt, create a backup first!** 🛡️
