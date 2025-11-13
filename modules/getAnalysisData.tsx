// Mock data service for analysis screen
// This file provides mock data for the analysis screen

// Helper function to generate mock activity grid data
function generateActivityGrid() {
  const grid: Record<number, Record<number, Record<number, number>>> = {};
  
  // Generate data for 12 months, 31 days, 24 hours
  for (let month = 0; month < 12; month++) {
    grid[month] = {};
    for (let day = 0; day < 31; day++) {
      grid[month][day] = {};
      for (let hour = 0; hour < 24; hour++) {
        // Random activity level (0-4, where 0 is no activity, 4 is high activity)
        grid[month][day][hour] = Math.random() < 0.7 ? 0 : Math.floor(Math.random() * 5);
      }
    }
  }
  
  return grid;
}

// Main export function
export const getAnalysisData = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const mockData = {
    totalHours: 127.5,
    targetHours: 200,
    percentComplete: 63.75,
    dailyAverage: 2.3,
    requiredDaily: 1.8,
    projection: {
      date: "2024-12-15",
      daysNeeded: 32,
      requiredDailyHours: 2.27
    },
    progressCurve: [
      { date: "2024-01-01", actual: 0, ideal: 0 },
      { date: "2024-01-02", actual: 2.5, ideal: 2.0 },
      { date: "2024-01-03", actual: 4.8, ideal: 4.0 },
      { date: "2024-01-04", actual: 7.2, ideal: 6.0 },
      { date: "2024-01-05", actual: 9.1, ideal: 8.0 },
      { date: "2024-01-06", actual: 12.3, ideal: 10.0 },
      { date: "2024-01-07", actual: 15.7, ideal: 12.0 },
      { date: "2024-01-08", actual: 18.2, ideal: 14.0 },
      { date: "2024-01-09", actual: 20.9, ideal: 16.0 },
      { date: "2024-01-10", actual: 23.5, ideal: 18.0 },
    ],
    activityByTag: {
      "practice": { hours: 85.2, sessions: 42 },
      "theory": { hours: 25.3, sessions: 18 },
      "performance": { hours: 17.0, sessions: 8 }
    },
    timeDistribution: {
      morning: 35.2,
      afternoon: 52.1,
      evening: 28.7,
      night: 11.5
    },
    activityGrid: generateActivityGrid(),
    streaks: {
      current: 7,
      max: 15
    },
    achievements: [
      {
        id: "first_week",
        name: "First Week",
        description: "Completed your first week of practice",
        earned: true,
        date: "2024-01-07"
      },
      {
        id: "consistency_king",
        name: "Consistency King",
        description: "Practiced for 7 days straight",
        earned: true,
        date: "2024-01-14"
      },
      {
        id: "century_club",
        name: "Century Club",
        description: "Reached 100 hours of practice",
        earned: true,
        date: "2024-02-15"
      },
      {
        id: "marathon_session",
        name: "Marathon Session",
        description: "Practiced for 5+ hours in one day",
        earned: false,
        date: ""
      }
    ],
    recentEntries: [
      {
        date: "2024-02-20",
        time_logged: 2.5,
        notes: "Worked on scales and arpeggios",
        tags: ["practice", "technique"]
      },
      {
        date: "2024-02-19",
        time_logged: 1.8,
        notes: "Music theory study session",
        tags: ["theory"]
      },
      {
        date: "2024-02-18",
        time_logged: 3.2,
        notes: "Prepared for upcoming performance",
        tags: ["practice", "performance"]
      }
    ]
  };
  
  return mockData;
};

// Default export as well (for flexibility)
export default getAnalysisData;