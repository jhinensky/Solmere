// utils/levelUtils.ts

// Level definitions with hours required and titles
export const LEVEL_DATA = [
  { level: 1, hours: 0, title: "Newbie" },
  { level: 2, hours: 1, title: "Curious" },
  { level: 3, hours: 3, title: "Committed" },
  { level: 4, hours: 5, title: "Dedicated" },
  { level: 5, hours: 10, title: "Focused" },
  { level: 6, hours: 15, title: "Learner" },
  { level: 7, hours: 21, title: "Apprentice" },
  { level: 8, hours: 28, title: "Student" },
  { level: 9, hours: 36, title: "Explorer" },
  { level: 10, hours: 45, title: "Seeker" },
  { level: 11, hours: 55, title: "Thinker" },
  { level: 12, hours: 66, title: "Doer" },
  { level: 13, hours: 78, title: "Achiever" },
  { level: 14, hours: 91, title: "Practitioner" },
  { level: 15, hours: 105, title: "Improver" },
  { level: 16, hours: 120, title: "Builder" },
  { level: 17, hours: 136, title: "Operator" },
  { level: 18, hours: 153, title: "Handler" },
  { level: 19, hours: 171, title: "Shaper" },
  { level: 20, hours: 190, title: "Innovator" },
  { level: 21, hours: 210, title: "Strategist" },
  { level: 22, hours: 231, title: "Developer" },
  { level: 23, hours: 253, title: "Planner" },
  { level: 24, hours: 276, title: "Organizer" },
  { level: 25, hours: 300, title: "Specialist" },
  { level: 26, hours: 325, title: "Problem Solver" },
  { level: 27, hours: 351, title: "Leader" },
  { level: 28, hours: 378, title: "Mentor" },
  { level: 29, hours: 406, title: "Guide" },
  { level: 30, hours: 435, title: "Advisor" },
  { level: 31, hours: 465, title: "Expert" },
  { level: 32, hours: 496, title: "Veteran" },
  { level: 33, hours: 528, title: "Skilled" },
  { level: 34, hours: 561, title: "Professional" },
  { level: 35, hours: 595, title: "Craftsman" },
  { level: 36, hours: 630, title: "Technician" },
  { level: 37, hours: 666, title: "Analyst" },
  { level: 38, hours: 703, title: "Engineer" },
  { level: 39, hours: 741, title: "Artisan" },
  { level: 40, hours: 780, title: "Designer" },
  { level: 41, hours: 820, title: "Innovator II" },
  { level: 42, hours: 861, title: "Visionary" },
  { level: 43, hours: 903, title: "Creator" },
  { level: 44, hours: 946, title: "Architect" },
  { level: 45, hours: 990, title: "Pioneer" },
  { level: 46, hours: 1035, title: "Trailblazer" },
  { level: 47, hours: 1081, title: "Elite" },
  { level: 48, hours: 1128, title: "Prodigy" },
  { level: 49, hours: 1176, title: "Champion" },
  { level: 50, hours: 1225, title: "Luminary" },
  { level: 51, hours: 1275, title: "Icon" },
  { level: 52, hours: 1326, title: "Renowned" },
  { level: 53, hours: 1378, title: "Distinguished" },
  { level: 54, hours: 1431, title: "Famed" },
  { level: 55, hours: 1485, title: "Respected" },
  { level: 56, hours: 1540, title: "Legendary" },
  { level: 57, hours: 1596, title: "Heroic" },
  { level: 58, hours: 1653, title: "Mythic" },
  { level: 59, hours: 1711, title: "Epic" },
  { level: 60, hours: 1770, title: "Supreme" },
  { level: 61, hours: 1850, title: "Overlord" },
  { level: 62, hours: 1940, title: "Grandmaster" },
  { level: 63, hours: 2040, title: "High Lord" },
  { level: 64, hours: 2150, title: "Elder" },
  { level: 65, hours: 2270, title: "Ancient" },
  { level: 66, hours: 2400, title: "Titan" },
  { level: 67, hours: 2540, title: "Immortal" },
  { level: 68, hours: 2690, title: "Celestial" },
  { level: 69, hours: 2850, title: "Deity" },
  { level: 70, hours: 3020, title: "Divine" },
  { level: 71, hours: 3200, title: "Ascendant" },
  { level: 72, hours: 3390, title: "Infinite" },
  { level: 73, hours: 3590, title: "Timeless" },
  { level: 74, hours: 3800, title: "Eternal" },
  { level: 75, hours: 4020, title: "Boundless" },
  { level: 76, hours: 4250, title: "Unstoppable" },
  { level: 77, hours: 4490, title: "Invincible" },
  { level: 78, hours: 4740, title: "Omnipotent" },
  { level: 79, hours: 5000, title: "Godlike" },
  { level: 80, hours: 5270, title: "Transcendent" },
  { level: 81, hours: 5550, title: "All-Knowing" },
  { level: 82, hours: 5840, title: "Supreme Being" },
  { level: 83, hours: 6140, title: "Universal" },
  { level: 84, hours: 6450, title: "Cosmic" },
  { level: 85, hours: 6770, title: "Reality Shaper" },
  { level: 86, hours: 7100, title: "Existence" },
  { level: 87, hours: 7440, title: "Infinity Walker" },
  { level: 88, hours: 7790, title: "Galaxy Maker" },
  { level: 89, hours: 8150, title: "Universe Weaver" },
  { level: 90, hours: 8520, title: "Dimension Keeper" },
  { level: 91, hours: 8700, title: "Time Lord" },
  { level: 92, hours: 8840, title: "Reality Bender" },
  { level: 93, hours: 8930, title: "Creator" },
  { level: 94, hours: 9260, title: "Architect of Reality" },
  { level: 95, hours: 9500, title: "The One" },
  { level: 96, hours: 9700, title: "Prime Being" },
  { level: 97, hours: 9800, title: "Eternal Flame" },
  { level: 98, hours: 9900, title: "The Infinite" },
  { level: 99, hours: 9950, title: "The Chosen" },
  { level: 100, hours: 10000, title: "Master" }
];

export function calculateLevel(hours: number): number {
  // Find the highest level where hours >= required hours
  for (let i = LEVEL_DATA.length - 1; i >= 0; i--) {
    if (hours >= LEVEL_DATA[i].hours) {
      return LEVEL_DATA[i].level;
    }
  }
  return 1; // Fallback to level 1
}

export function getLevelData(level: number) {
  const levelData = LEVEL_DATA.find(data => data.level === level);
  return levelData || LEVEL_DATA[0]; // Fallback to level 1 data
}

export function getLevelDataByHours(hours: number) {
  const level = calculateLevel(hours);
  return getLevelData(level);
}

export function getNextLevel(currentLevel: number) {
  const nextLevelData = LEVEL_DATA.find(data => data.level === currentLevel + 1);
  return nextLevelData || null; // Returns null if at max level
}

export function getProgressToNextLevel(hours: number): number {
  const currentLevel = calculateLevel(hours);
  const currentLevelData = getLevelData(currentLevel);
  const nextLevelData = getNextLevel(currentLevel);
  
  // If at max level, return 1 (100% progress)
  if (!nextLevelData) {
    return 1;
  }
  
  const currentLevelHours = currentLevelData.hours;
  const nextLevelHours = nextLevelData.hours;
  
  const progress = (hours - currentLevelHours) / (nextLevelHours - currentLevelHours);
  return Math.max(0, Math.min(1, progress));
}

export function getHoursToNextLevel(hours: number): number {
  const currentLevel = calculateLevel(hours);
  const nextLevelData = getNextLevel(currentLevel);
  
  // If at max level, return 0
  if (!nextLevelData) {
    return 0;
  }
  
  return Math.max(0, nextLevelData.hours - hours);
}

// Helper function to get level color based on level
export function getLevelColor(level: number): string {
  if (level >= 17) return '#FF6B6B'; // Transcendent - Red
  if (level >= 15) return '#4ECDC4'; // Legend+ - Teal
  if (level >= 13) return '#45B7D1'; // Master+ - Blue
  if (level >= 10) return '#96CEB4'; // Professional+ - Green
  if (level >= 7) return '#FFEAA7'; // Talented+ - Yellow
  if (level >= 4) return '#DDA0DD'; // Dedicated+ - Purple
  return '#B0B0B0'; // Newbie-Committed - Gray
}

// Helper function to format level display
export function formatLevelDisplay(hours: number): string {
  const levelData = getLevelDataByHours(hours);
  return `Lv.${levelData.level} ${levelData.title}`;
}

// Helper function to get achievement message
export function getAchievementMessage(oldHours: number, newHours: number): string | null {
  const oldLevel = calculateLevel(oldHours);
  const newLevel = calculateLevel(newHours);
  
  if (newLevel > oldLevel) {
    const newLevelData = getLevelData(newLevel);
    return `🎉 Level Up! You're now ${newLevelData.title} (Lv.${newLevel})!`;
  }
  
  return null;
}