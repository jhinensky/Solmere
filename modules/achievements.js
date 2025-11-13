const tracker = require('./tracker-core');
const analytics = require('./analytics');

class Achievements {
  constructor() {
    this.achievementDefinitions = [
      {
        id: 'first-hour',
        name: 'First Hour',
        description: 'Log your first hour of practice',
        check: (data) => analytics.getTotalHours() >= 1 && !data.achievements.some(a => a.id === 'first-hour')
      },
      {
        id: 'ten-hours',
        name: 'Ten Hours',
        description: 'Reach 10 hours of practice',
        check: (data) => analytics.getTotalHours() >= 10 && !data.achievements.some(a => a.id === 'ten-hours')
      },
      {
        id: 'hundred-hours',
        name: '100 Hours',
        description: 'Reach 100 hours of practice',
        check: (data) => analytics.getTotalHours() >= 100 && !data.achievements.some(a => a.id === 'hundred-hours')
      },
      {
        id: 'seven-day-streak',
        name: '7-Day Streak',
        description: 'Practice for 7 consecutive days',
        check: (data) => data.streaks.current >= 7 && !data.achievements.some(a => a.id === 'seven-day-streak')
      },
      {
        id: 'thirty-day-streak',
        name: '30-Day Streak',
        description: 'Practice for 30 consecutive days',
        check: (data) => data.streaks.current >= 30 && !data.achievements.some(a => a.id === 'thirty-day-streak')
      },
      {
        id: 'marathon-day',
        name: 'Marathon Day',
        description: 'Practice for more than 5 hours in a single day',
        check: (data) => {
          if (data.achievements.some(a => a.id === 'marathon-day')) return false;
          const dayTotals = {};
          data.entries.forEach(entry => {
            dayTotals[entry.date] = (dayTotals[entry.date] || 0) + entry.time_logged;
          });
          return Object.values(dayTotals).some(minutes => minutes >= 300);
        }
      }
    ];
  }

  checkAchievements() {
    const newAchievements = [];
    const currentDate = new Date().toISOString().split('T')[0];

    this.achievementDefinitions.forEach(definition => {
      if (definition.check(tracker.data)) {
        const achievement = {
          id: definition.id,
          name: definition.name,
          description: definition.description,
          earned: true,
          date: currentDate
        };
        tracker.data.achievements.push(achievement);
        newAchievements.push(achievement);
      }
    });

    if (newAchievements.length > 0) {
      tracker.saveData();
    }

    return newAchievements;
  }
}

module.exports = new Achievements();