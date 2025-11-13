import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { skillStorage, Skill, getTotalHours, getTodaysHours, getHoursForDate } from '../utils/skillStorage';

export interface SkillProgress {
  skillId: string;
  name: string;
  verifiedHours: number;
  manualHours: number;
  totalHours: number;
  percentageComplete: number;
  hoursRemaining: number;
  color: string;
}
  
export interface StatusBarData {
  totalSkills: number;
  totalHoursPracticed: number;
  averageProgress: number;
  skillsCompleted: number;
  skillsInProgress: number;
  skillProgress: SkillProgress[];
}

export interface SkillsContextValue {
  skills: Skill[];
  loading: boolean;
  statusBarData: StatusBarData;
  addSkill: (skill: Omit<Skill, 'id' | 'createdAt' | 'streak' | 'completedDates' | 'verifiedHours' | 'manualHours'>) => Promise<Skill>;
  updateSkill: (skillId: string, updates: Partial<Skill>) => Promise<void>;
  deleteSkill: (skillId: string) => Promise<void>;
  markSkillCompleted: (skillId: string) => Promise<void>;
  refreshSkills: () => Promise<void>;
  addManualHours: (skillId: string, hours: number) => Promise<void>;
  addVerifiedHours: (skillId: string, hours: number) => Promise<void>;
  setManualHours: (skillId: string, hours: number) => Promise<void>;
  setVerifiedHours: (skillId: string, hours: number) => Promise<void>;
  resetSkillHours: (skillId: string) => Promise<void>;
  getSkillById: (skillId: string) => Skill | undefined;
  getTotalHours: (skill: Skill) => number;
  getTodaysHours: (skill: Skill) => number;
  getHoursForDate: (skill: Skill, date: string) => number;
}

const SkillsContext = createContext<SkillsContextValue | undefined>(undefined);

export const SkillsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper function to calculate total hours
  const getTotalHoursHelper = useCallback((skill: Skill): number => {
    return getTotalHours(skill);
  }, []);

  // Helper function to get today's hours
  const getTodaysHoursHelper = useCallback((skill: Skill): number => {
    return getTodaysHours(skill);
  }, []);

  // Helper function to get hours for a specific date
  const getHoursForDateHelper = useCallback((skill: Skill, date: string): number => {
    return getHoursForDate(skill, date);
  }, []);

  // Get skill by ID
  const getSkillById = useCallback((skillId: string): Skill | undefined => {
    return skills.find(skill => skill.id === skillId);
  }, [skills]);

  // Calculate status bar data using useMemo for performance
  const statusBarData: StatusBarData = useMemo(() => {
    const MASTERY_HOURS = 10000;
    
    const skillProgress: SkillProgress[] = skills.map(skill => {
      const totalHours = getTotalHoursHelper(skill);
      return {
        skillId: skill.id,
        name: skill.name,
        verifiedHours: skill.verifiedHours,
        manualHours: skill.manualHours,
        totalHours,
        percentageComplete: Math.min((totalHours / MASTERY_HOURS) * 100, 100),
        hoursRemaining: Math.max(MASTERY_HOURS - totalHours, 0),
        color: skill.color
      };
    });

    const totalHoursPracticed = skills.reduce((sum, skill) => sum + getTotalHoursHelper(skill), 0);
    const skillsCompleted = skills.filter(skill => getTotalHoursHelper(skill) >= MASTERY_HOURS).length;
    const skillsInProgress = skills.length - skillsCompleted;
    
    const averageProgress = skills.length > 0 
      ? skillProgress.reduce((sum, progress) => sum + progress.percentageComplete, 0) / skills.length
      : 0;

    return {
      totalSkills: skills.length,
      totalHoursPracticed,
      averageProgress,
      skillsCompleted,
      skillsInProgress,
      skillProgress
    };
  }, [skills, getTotalHoursHelper]);

  const loadSkills = useCallback(async () => {
    try {
      setLoading(true);
      const loadedSkills = await skillStorage.getSkills();
      setSkills(loadedSkills);
    } catch (error) {
      console.error('Error loading skills:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const addSkill = useCallback(async (skillData: Omit<Skill, 'id' | 'createdAt' | 'streak' | 'completedDates' | 'verifiedHours' | 'manualHours'>): Promise<Skill> => {
    try {
      const newSkill = await skillStorage.saveSkill(skillData);
      setSkills(prev => [...prev, newSkill]);
      return newSkill;
    } catch (error) {
      console.error('Error adding skill:', error);
      throw error;
    }
  }, []);

  const updateSkill = useCallback(async (skillId: string, updates: Partial<Skill>) => {
    try {
      const updatedSkill = await skillStorage.updateSkill(skillId, updates);
      if (updatedSkill) {
        setSkills(prev => prev.map(skill => 
          skill.id === skillId ? updatedSkill : skill
        ));
      }
    } catch (error) {
      console.error('Error updating skill:', error);
      throw error;
    }
  }, []);

  const deleteSkill = useCallback(async (skillId: string) => {
    try {
      await skillStorage.deleteSkill(skillId);
      setSkills(prev => prev.filter(skill => skill.id !== skillId));
    } catch (error) {
      console.error('Error deleting skill:', error);
      throw error;
    }
  }, []);

  const markSkillCompleted = useCallback(async (skillId: string) => {
    try {
      const updatedSkill = await skillStorage.markSkillCompleted(skillId);
      if (updatedSkill) {
        setSkills(prev => prev.map(skill => 
          skill.id === skillId ? updatedSkill : skill
        ));
      }
    } catch (error) {
      console.error('Error marking skill completed:', error);
      throw error;
    }
  }, []);

  const addManualHours = useCallback(async (skillId: string, hours: number) => {
    try {
      const updatedSkill = await skillStorage.addManualHours(skillId, hours);
      if (updatedSkill) {
        setSkills(prev => prev.map(skill => 
          skill.id === skillId ? updatedSkill : skill
        ));
      }
    } catch (error) {
      console.error('Error adding manual hours:', error);
      throw error;
    }
  }, []);

  const addVerifiedHours = useCallback(async (skillId: string, hours: number) => {
    try {
      const updatedSkill = await skillStorage.addVerifiedHours(skillId, hours);
      if (updatedSkill) {
        setSkills(prev => prev.map(skill => 
          skill.id === skillId ? updatedSkill : skill
        ));
      }
    } catch (error) {
      console.error('Error adding verified hours:', error);
      throw error;
    }
  }, []);

  const setManualHours = useCallback(async (skillId: string, hours: number) => {
    try {
      const updatedSkill = await skillStorage.setManualHours(skillId, hours);
      if (updatedSkill) {
        setSkills(prev => prev.map(skill => 
          skill.id === skillId ? updatedSkill : skill
        ));
      }
    } catch (error) {
      console.error('Error setting manual hours:', error);
      throw error;
    }
  }, []);

  const setVerifiedHours = useCallback(async (skillId: string, hours: number) => {
    try {
      const updatedSkill = await skillStorage.setVerifiedHours(skillId, hours);
      if (updatedSkill) {
        setSkills(prev => prev.map(skill => 
          skill.id === skillId ? updatedSkill : skill
        ));
      }
    } catch (error) {
      console.error('Error setting verified hours:', error);
      throw error;
    }
  }, []);

  const resetSkillHours = useCallback(async (skillId: string) => {
    try {
      const updatedSkill = await skillStorage.resetSkillHours(skillId);
      if (updatedSkill) {
        setSkills(prev => prev.map(skill => 
          skill.id === skillId ? updatedSkill : skill
        ));
      }
    } catch (error) {
      console.error('Error resetting skill hours:', error);
      throw error;
    }
  }, []);

  useEffect(() => {
    loadSkills();
  }, [loadSkills]);

  const value: SkillsContextValue = {
    skills,
    loading,
    statusBarData,
    addSkill,
    updateSkill,
    deleteSkill,
    markSkillCompleted,
    refreshSkills: loadSkills,
    addManualHours,
    addVerifiedHours,
    setManualHours,
    setVerifiedHours,
    resetSkillHours,
    getSkillById,
    getTotalHours: getTotalHoursHelper,
    getTodaysHours: getTodaysHoursHelper,
    getHoursForDate: getHoursForDateHelper
  };

  return (
    <SkillsContext.Provider value={value}>
      {children}
    </SkillsContext.Provider>
  );
};

export const useSkills = () => {
  const context = useContext(SkillsContext);
  if (!context) {
    throw new Error('useSkills must be used within a SkillsProvider');
  }
  return context;
};