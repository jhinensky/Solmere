const tracker = require('./tracker-core');
const analytics = require('./analytics');

class Projections {
  getProgressCurve() {
    const startDate = new Date(tracker.data.user.start_date);
    const currentDate = new Date();
    const targetDate = tracker.data.user.target_date ? 
      new Date(tracker.data.user.target_date) : null;
    const totalDays = targetDate ? 
      Math.ceil((targetDate - startDate) / (1000 * 60 * 60 * 24)) : null;
    
    // Group entries by day
    const dailyProgress = {};
    tracker.data.entries.forEach(entry => {
      if (!dailyProgress[entry.date]) {
        dailyProgress[entry.date] = 0;
      }
      dailyProgress[entry.date] += entry.time_logged / 60; // Convert to hours
    });
    
    // Create cumulative progress
    let cumulativeHours = 0;
    const progressData = [];
    const date = new Date(startDate);
    
    while (date <= currentDate) {
      const dateStr = date.toISOString().split('T')[0];
      cumulativeHours += dailyProgress[dateStr] || 0;
      
      progressData.push({
        date: dateStr,
        actual: cumulativeHours,
        ideal: totalDays ? 
          (tracker.data.user.target_hours * 
           daysBetween(startDate, dateStr) / totalDays) : null
      });
      
      date.setDate(date.getDate() + 1);
    }
    
    return progressData;
  }

  getMilestoneProjections() {
    const milestones = [100, 500, 1000, 5000, 10000];
    const currentHours = analytics.getTotalHours();
    const dailyAverage = analytics.getDailyAverage();
    
    return milestones
      .filter(m => m > currentHours)
      .map(milestone => {
        const hoursNeeded = milestone - currentHours;
        const daysNeeded = hoursNeeded / dailyAverage;
        const projectionDate = new Date();
        projectionDate.setDate(projectionDate.getDate() + daysNeeded);
        
        return {
          milestone,
          hoursNeeded,
          daysNeeded: Math.ceil(daysNeeded),
          projectionDate: projectionDate.toISOString().split('T')[0]
        };
      });
  }
}

module.exports = new Projections();