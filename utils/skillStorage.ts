import AsyncStorage from '@react-native-async-storage/async-storage';
const SKILLS_KEY = 'skills';

export interface Skill {
  id: string;
  name: string;
  goalHours: number;
  frequency: 'Daily' | 'Weekly' | 'Monthly';
  selectedDays?: string[];
  color: string;
  note: string;
  verifiedHours: number;
  manualHours: number;
  reminderEnabled: boolean;
  createdAt: string;
  streak: number;
  completedDates: string[];
  lastPracticed?: string;
  dailyHoursLog?: { [date: string]: number }; // Track daily hours: { "2024-01-15": 2.5, "2024-01-16": 1.0 }
}

// Helper to get total hours
export const getTotalHours = (skill: Skill): number => {
  return skill.verifiedHours + skill.manualHours;
};

// Helper to get today's hours
export const getTodaysHours = (skill: Skill): number => {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  return skill.dailyHoursLog?.[today] || 0;
};

// Helper to get hours for a specific date
export const getHoursForDate = (skill: Skill, date: string): number => {
  return skill.dailyHoursLog?.[date] || 0;
};

export const skillStorage = {
  async getSkills(): Promise<Skill[]> {
    try {
      const skills = await AsyncStorage.getItem(SKILLS_KEY);
      const parsedSkills = skills ? JSON.parse(skills) : [];
      
      // Migration: Convert old hoursPracticed to verifiedHours if needed
      return parsedSkills.map((skill: any) => {
        if (skill.hoursPracticed !== undefined && skill.verifiedHours === undefined) {
          return {
            ...skill,
            verifiedHours: skill.hoursPracticed || 0,
            manualHours: 0,
            hoursPracticed: undefined // Remove old property
          };
        }
        return {
          ...skill,
          verifiedHours: skill.verifiedHours || 0,
          manualHours: skill.manualHours || 0,
          dailyHoursLog: skill.dailyHoursLog || {}
        };
      });
    } catch (error) {
      console.error('Error getting skills:', error);
      return [];
    }
  },

  // Save a new skill
  async saveSkill(skill: Omit<Skill, 'id' | 'createdAt' | 'streak' | 'completedDates' | 'verifiedHours' | 'manualHours'>): Promise<Skill> {
    try {
      const skills = await this.getSkills();
      const newSkill: Skill = {
        ...skill,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        streak: 0,
        completedDates: [],
        verifiedHours: 0,
        manualHours: 0,
        dailyHoursLog: {}
      };
      
      const updatedSkills = [...skills, newSkill];
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return newSkill;
    } catch (error) {
      console.error('Error saving skill:', error);
      throw error;
    }
  },

  // Update an existing skill
  async updateSkill(skillId: string, updates: Partial<Skill>): Promise<Skill | null> {
    try {
      const skills = await this.getSkills();
      const updatedSkills = skills.map(skill => 
        skill.id === skillId ? { ...skill, ...updates } : skill
      );
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return updatedSkills.find(s => s.id === skillId) || null;
    } catch (error) {
      console.error('Error updating skill:', error);
      throw error;
    }
  },

  // Add verified hours (from focus sessions)
  async addVerifiedHours(skillId: string, hours: number): Promise<Skill | null> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const skills = await this.getSkills();
      const updatedSkills = skills.map(skill => 
        skill.id === skillId 
          ? { 
              ...skill, 
              verifiedHours: skill.verifiedHours + hours,
              lastPracticed: new Date().toISOString(),
              dailyHoursLog: {
                ...skill.dailyHoursLog,
                [today]: (skill.dailyHoursLog?.[today] || 0) + hours
              }
            }
          : skill
      );
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return updatedSkills.find(s => s.id === skillId) || null;
    } catch (error) {
      console.error('Error adding verified hours:', error);
      throw error;
    }
  },

  // Add manual hours
  async addManualHours(skillId: string, hours: number): Promise<Skill | null> {
    try {
      const today = new Date().toISOString().split('T')[0];
      const skills = await this.getSkills();
      const updatedSkills = skills.map(skill => 
        skill.id === skillId 
          ? { 
              ...skill, 
              manualHours: skill.manualHours + hours,
              lastPracticed: new Date().toISOString(),
              dailyHoursLog: {
                ...skill.dailyHoursLog,
                [today]: (skill.dailyHoursLog?.[today] || 0) + hours
              }
            }
          : skill
      );
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return updatedSkills.find(s => s.id === skillId) || null;
    } catch (error) {
      console.error('Error adding manual hours:', error);
      throw error;
    }
  },

  // Set manual hours (replace, not add)
  async setManualHours(skillId: string, hours: number): Promise<Skill | null> {
    try {
      const skills = await this.getSkills();
      const updatedSkills = skills.map(skill => 
        skill.id === skillId 
          ? { 
              ...skill, 
              manualHours: hours,
              lastPracticed: new Date().toISOString()
            }
          : skill
      );
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return updatedSkills.find(s => s.id === skillId) || null;
    } catch (error) {
      console.error('Error setting manual hours:', error);
      throw error;
    }
  },

  // Set verified hours (replace, not add)
  async setVerifiedHours(skillId: string, hours: number): Promise<Skill | null> {
    try {
      const skills = await this.getSkills();
      const updatedSkills = skills.map(skill => 
        skill.id === skillId 
          ? { 
              ...skill, 
              verifiedHours: hours,
              lastPracticed: new Date().toISOString()
            }
          : skill
      );
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return updatedSkills.find(s => s.id === skillId) || null;
    } catch (error) {
      console.error('Error setting verified hours:', error);
      throw error;
    }
  },

  // Delete a skill
  async deleteSkill(skillId: string): Promise<void> {
    try {
      const skills = await this.getSkills();
      const updatedSkills = skills.filter(skill => skill.id !== skillId);
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
    } catch (error) {
      console.error('Error deleting skill:', error);
      throw error;
    }
  },

  // Mark skill as completed for today
  async markSkillCompleted(skillId: string): Promise<Skill | null> {
    try {
      const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const skills = await this.getSkills();
      
      const updatedSkills = skills.map(skill => {
        if (skill.id === skillId) {
          const completedDates = skill.completedDates || [];
          if (!completedDates.includes(today)) {
            return {
              ...skill,
              completedDates: [...completedDates, today],
              streak: skill.streak + 1,
              lastPracticed: new Date().toISOString()
            };
          }
        }
        return skill;
      });
      
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return updatedSkills.find(s => s.id === skillId) || null;
    } catch (error) {
      console.error('Error marking skill completed:', error);
      throw error;
    }
  },

  // Get skill by ID
  async getSkillById(skillId: string): Promise<Skill | null> {
    try {
      const skills = await this.getSkills();
      return skills.find(skill => skill.id === skillId) || null;
    } catch (error) {
      console.error('Error getting skill by ID:', error);
      return null;
    }
  },

  // Reset all hours for a skill
  async resetSkillHours(skillId: string): Promise<Skill | null> {
    try {
      const skills = await this.getSkills();
      const updatedSkills = skills.map(skill => 
        skill.id === skillId 
          ? { 
              ...skill, 
              verifiedHours: 0,
              manualHours: 0,
              lastPracticed: undefined
            }
          : skill
      );
      await AsyncStorage.setItem(SKILLS_KEY, JSON.stringify(updatedSkills));
      return updatedSkills.find(s => s.id === skillId) || null;
    } catch (error) {
      console.error('Error resetting skill hours:', error);
      throw error;
    }
  }
};