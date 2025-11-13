const tracker = require('./tracker-core');
const { getCurrentDate, daysBetween } = require('../utils/helpers');

class Analytics {
  getTotalHours() {
    const totalMinutes = tracker.data.entries.reduce(
      (sum, entry) => sum + entry.time_logged, 0
    );
    return totalMinutes / 60;
  }

  getDailyAverage() {
    const totalHours = this.getTotalHours();
    const daysTracked = daysBetween(
      tracker.data.user.start_date, 
      getCurrentDate()
    );
    return totalHours / Math.max(1, daysTracked);
  }

  getRemainingHours() {
    return Math.max(0, tracker.data.user.target_hours - this.getTotalHours());
  }

  getProjection() {
    const remainingHours = this.getRemainingHours();
    const dailyAverage = this.getDailyAverage();
    const daysNeeded = remainingHours / dailyAverage;
    
    const projectionDate = new Date();
    projectionDate.setDate(projectionDate.getDate() + daysNeeded);
    
    return {
      date: projectionDate.toISOString().split('T')[0],
      daysNeeded: Math.ceil(daysNeeded),
      requiredDailyHours: dailyAverage
    };
  }

  getRequiredDailyForTarget(targetDate) {
    const remainingHours = this.getRemainingHours();
    const daysRemaining = daysBetween(getCurrentDate(), targetDate);
    return remainingHours / Math.max(1, daysRemaining);
  }

  getActivityByTag() {
    const tagMap = {};
    
    tracker.data.entries.forEach(entry => {
      entry.tags.forEach(tag => {
        if (!tagMap[tag]) {
          tagMap[tag] = {
            hours: 0,
            sessions: 0
          };
        }
        tagMap[tag].hours += entry.time_logged / 60;
        tagMap[tag].sessions += 1;
      });
    });
    
    return tagMap;
  }

  getTimeDistribution() {
    const distribution = {
      morning: 0,    // 5am - 12pm
      afternoon: 0,  // 12pm - 5pm
      evening: 0,    // 5pm - 9pm
      night: 0       // 9pm - 5am
    };
    
    tracker.data.entries.forEach(entry => {
      // Assuming entry has a time property (would need to modify addEntry to include time)
      const hour = entry.time ? parseInt(entry.time.split(':')[0]) : 12;
      
      if (hour >= 5 && hour < 12) distribution.morning += entry.time_logged;
      else if (hour >= 12 && hour < 17) distribution.afternoon += entry.time_logged;
      else if (hour >= 17 && hour < 21) distribution.evening += entry.time_logged;
      else distribution.night += entry.time_logged;
    });
    
    // Convert to hours
    Object.keys(distribution).forEach(key => {
      distribution[key] = distribution[key] / 60;
    });
    
    return distribution;
  }
}

module.exports = new Analytics();