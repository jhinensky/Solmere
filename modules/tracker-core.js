const fs = require('fs');
const path = require('path');
const { validateEntry, validateUser } = require('../utils/validation');
const { formatDate, getCurrentDate } = require('../utils/helpers');

class SkillTimeTracker {
  constructor() {
    this.dataPath = path.join(__dirname, '../data/tracker-data.json');
    this.backupPath = path.join(__dirname, '../data/backups');
    this.loadData();
  }

  // Load or initialize data
  loadData() {
    try {
      if (fs.existsSync(this.dataPath)) {
        const rawData = fs.readFileSync(this.dataPath);
        this.data = JSON.parse(rawData);
      } else {
        this.initializeData();
      }
    } catch (error) {
      console.error('Error loading data:', error);
      this.initializeData();
    }
  }

  initializeData() {
    this.data = {
      user: {
        name: '',
        target_skill: '',
        target_hours: 0,
        start_date: getCurrentDate(),
        target_date: null
      },
      entries: [],
      streaks: {
        current: 0,
        max: 0
      },
      achievements: []
    };
    this.saveData();
  }

  // Save data with backup
  saveData() {
    try {
      // Create backup
      if (!fs.existsSync(this.backupPath)) {
        fs.mkdirSync(this.backupPath, { recursive: true });
      }
      const backupFile = path.join(this.backupPath, `backup-${Date.now()}.json`);
      fs.copyFileSync(this.dataPath, backupFile);

      // Save main file
      fs.writeFileSync(this.dataPath, JSON.stringify(this.data, null, 2));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }

  // CRUD Operations
  addEntry(date, timeLogged, notes = '', tags = []) {
    const newEntry = {
      date: formatDate(date),
      time_logged: timeLogged,
      notes,
      tags
    };

    if (!validateEntry(newEntry)) {
      throw new Error('Invalid entry data');
    }

    this.data.entries.push(newEntry);
    this.updateStreaks();
    this.saveData();
    return newEntry;
  }

  updateEntry(index, updatedData) {
    if (index < 0 || index >= this.data.entries.length) {
      throw new Error('Invalid entry index');
    }

    const updatedEntry = {
      ...this.data.entries[index],
      ...updatedData,
      date: updatedData.date ? formatDate(updatedData.date) : this.data.entries[index].date
    };

    if (!validateEntry(updatedEntry)) {
      throw new Error('Invalid entry data');
    }

    this.data.entries[index] = updatedEntry;
    this.updateStreaks();
    this.saveData();
    return updatedEntry;
  }

  deleteEntry(index) {
    if (index < 0 || index >= this.data.entries.length) {
      throw new Error('Invalid entry index');
    }

    const deletedEntry = this.data.entries.splice(index, 1)[0];
    this.updateStreaks();
    this.saveData();
    return deletedEntry;
  }

  // Streak calculation
  updateStreaks() {
    if (this.data.entries.length === 0) {
      this.data.streaks.current = 0;
      return;
    }

    // Sort entries by date
    const sortedEntries = [...this.data.entries].sort((a, b) => 
      new Date(a.date) - new Date(b.date)
    );

    let currentStreak = 0;
    let maxStreak = this.data.streaks.max || 0;
    let prevDate = null;

    // Check for consecutive days
    for (let i = sortedEntries.length - 1; i >= 0; i--) {
      const entryDate = new Date(sortedEntries[i].date);
      
      if (!prevDate) {
        currentStreak = 1;
        prevDate = entryDate;
        continue;
      }

      const dayDiff = (prevDate - entryDate) / (1000 * 60 * 60 * 24);
      
      if (dayDiff === 1) { // Consecutive day
        currentStreak++;
      } else if (dayDiff > 1) { // Streak broken
        break;
      }

      prevDate = entryDate;
    }

    this.data.streaks.current = currentStreak;
    this.data.streaks.max = Math.max(maxStreak, currentStreak);
  }

  // User profile management
  updateUserProfile(profileData) {
    const updatedProfile = {
      ...this.data.user,
      ...profileData
    };

    if (!validateUser(updatedProfile)) {
      throw new Error('Invalid user data');
    }

    this.data.user = updatedProfile;
    this.saveData();
    return updatedProfile;
  }
}

module.exports = new SkillTimeTracker();