// app/tabs/analysis/components/types.ts

export type Achievement = {
  id: string;
  name: string;
  description: string;
  earned: boolean;
  date: string;
};

export type ProgressDataPoint = {
  date: string;
  actual: number;
  ideal: number | null;
};

export type ActivityGridData = Record<number, Record<number, Record<number, number>>>;

export type StatsCardProps = {
  title: string;
  value: string | number;
  unit?: string;
};

export type ProgressChartProps = {
  currentHours: number;
  targetHours: number;
  progressData: ProgressDataPoint[];
};

export type ActivityGridProps = {
  activityData: ActivityGridData;
};

export type AchievementBadgeProps = {
  achievement: Achievement;
};