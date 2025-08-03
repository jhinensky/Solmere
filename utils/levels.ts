// utils/levelUtils.ts

// Level definitions with hours required and titles
export const LEVEL_DATA = [
  { level: 1, hours: 0, title: "Newbie", description: "Just getting started" },
  { level: 2, hours: 5, title: "Curious", description: "Showing some interest" },
  { level: 3, hours: 15, title: "Committed", description: "Taking it seriously" },
  { level: 4, hours: 30, title: "Dedicated", description: "Building momentum" },
  { level: 5, hours: 50, title: "Focused", description: "In the zone" },
  { level: 6, hours: 75, title: "Skilled", description: "Getting good" },
  { level: 7, hours: 100, title: "Talented", description: "Natural ability showing" },
  { level: 8, hours: 150, title: "Expert", description: "Impressive skills" },
  { level: 9, hours: 200, title: "Advanced", description: "Highly competent" },
  { level: 10, hours: 300, title: "Professional", description: "Career-level skill" },
  { level: 11, hours: 500, title: "Virtuoso", description: "Exceptional talent" },
  { level: 12, hours: 750, title: "Elite", description: "Top-tier performer" },
  { level: 13, hours: 1000, title: "Master", description: "True mastery achieved" },
  { level: 14, hours: 1500, title: "Grandmaster", description: "Beyond ordinary limits" },
  { level: 15, hours: 2500, title: "Legend", description: "Legendary status" },
  { level: 16, hours: 5000, title: "Mythical", description: "Stuff of legends" },
  { level: 17, hours: 10000, title: "Transcendent", description: "Mastery transcended" },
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