

import React, { useMemo, useState } from 'react';
import {
  Alert,
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const { width: screenWidth } = Dimensions.get('window');

interface SessionData {
  id: string;
  date: string;
  hours: number;
  skillId: string;
}

interface SkillData {
  id: string;
  name: string;
  totalHours: number;
  sessions: SessionData[];
  targetHoursPerDay: number;
  targetMasteryHours: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  unlockedDate?: string;
}

const SkillTrackingAnalysis = () => {
  const [skills, setSkills] = useState<SkillData[]>([
    {
      id: '1',
      name: 'Guitar',
      totalHours: 45.5,
      targetHoursPerDay: 1.5,
      targetMasteryHours: 1000,
      sessions: [
        { id: '1', date: '2025-08-01', hours: 2, skillId: '1' },
        { id: '2', date: '2025-08-02', hours: 1.5, skillId: '1' },
        { id: '3', date: '2025-08-03', hours: 3, skillId: '1' },
        { id: '4', date: '2025-08-05', hours: 2.5, skillId: '1' },
        { id: '5', date: '2025-08-06', hours: 1, skillId: '1' },
        { id: '6', date: '2025-08-07', hours: 2, skillId: '1' },
        { id: '7', date: '2025-08-08', hours: 1.5, skillId: '1' },
        { id: '8', date: '2025-08-09', hours: 2, skillId: '1' },
        { id: '9', date: '2025-08-10', hours: 3, skillId: '1' },
        { id: '10', date: '2025-08-11', hours: 1.5, skillId: '1' },
      ]
    },
    {
      id: '2',
      name: 'Programming',
      totalHours: 120.75,
      targetHoursPerDay: 4,
      targetMasteryHours: 2000,
      sessions: [
        { id: '11', date: '2025-08-01', hours: 4, skillId: '2' },
        { id: '12', date: '2025-08-02', hours: 3.5, skillId: '2' },
        { id: '13', date: '2025-08-04', hours: 5, skillId: '2' },
        { id: '14', date: '2025-08-05', hours: 3, skillId: '2' },
        { id: '15', date: '2025-08-06', hours: 4.5, skillId: '2' },
        { id: '16', date: '2025-08-07', hours: 6, skillId: '2' },
        { id: '17', date: '2025-08-08', hours: 2, skillId: '2' },
        { id: '18', date: '2025-08-10', hours: 4, skillId: '2' },
        { id: '19', date: '2025-08-11', hours: 5, skillId: '2' },
      ]
    }
  ]);

  const [selectedSkillId, setSelectedSkillId] = useState<string>('1');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSessionHours, setNewSessionHours] = useState('');
  const [newSessionDate, setNewSessionDate] = useState(new Date().toISOString().split('T')[0]);

  const selectedSkill = skills.find(skill => skill.id === selectedSkillId);

  // Calculate analytics
  const analytics = useMemo(() => {
    if (!selectedSkill) return null;

    const sessions = selectedSkill.sessions.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    // Streak calculation
    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 0;
    const today = new Date().toDateString();
    
    const sessionDates = sessions.map(s => new Date(s.date).toDateString());
    const uniqueDates = [...new Set(sessionDates)].sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    
    for (let i = 0; i < uniqueDates.length; i++) {
      const date = new Date(uniqueDates[i]);
      const nextDate = i < uniqueDates.length - 1 ? new Date(uniqueDates[i + 1]) : null;
      
      tempStreak++;
      
      if (nextDate && (nextDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24) > 1) {
        maxStreak = Math.max(maxStreak, tempStreak);
        if (uniqueDates[i] === today || (new Date().getTime() - date.getTime()) / (1000 * 60 * 60 * 24) <= 1) {
          currentStreak = tempStreak;
        }
        tempStreak = 0;
      }
    }
    maxStreak = Math.max(maxStreak, tempStreak);
    
    // Progress calculations
    const progressToMastery = (selectedSkill.totalHours / selectedSkill.targetMasteryHours) * 100;
    const remainingHours = selectedSkill.targetMasteryHours - selectedSkill.totalHours;
    const daysToMastery = Math.ceil(remainingHours / selectedSkill.targetHoursPerDay);
    
    // Weekly progress (last 7 days)
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayHours = sessions
        .filter(s => s.date === dateStr)
        .reduce((sum, s) => sum + s.hours, 0);
      last7Days.push({ date: dateStr, hours: dayHours });
    }
    
    // Global rank (simplified - based on total hours)
    const allSkillsHours = skills.map(s => s.totalHours).sort((a, b) => b - a);
    const rank = allSkillsHours.indexOf(selectedSkill.totalHours) + 1;
    
    return {
      currentStreak,
      maxStreak,
      progressToMastery,
      remainingHours,
      daysToMastery,
      last7Days,
      globalRank: rank,
      averageHoursPerDay: selectedSkill.totalHours / sessions.length || 0,
      totalSessions: sessions.length,
    };
  }, [selectedSkill, skills]);

  // Achievements system
  const achievements: Achievement[] = useMemo(() => {
    if (!selectedSkill) return [];
    
    return [
      {
        id: 'first_session',
        title: 'First Steps',
        description: 'Complete your first practice session',
        unlocked: selectedSkill.sessions.length > 0,
      },
      {
        id: 'streak_7',
        title: 'Week Warrior',
        description: 'Practice for 7 days in a row',
        unlocked: (analytics?.currentStreak || 0) >= 7,
      },
      {
        id: 'hours_10',
        title: 'Double Digits',
        description: 'Reach 10 total hours',
        unlocked: selectedSkill.totalHours >= 10,
      },
      {
        id: 'hours_100',
        title: 'Century Club',
        description: 'Reach 100 total hours',
        unlocked: selectedSkill.totalHours >= 100,
      },
      {
        id: 'consistent',
        title: 'Consistency King',
        description: 'Practice every day for a month',
        unlocked: (analytics?.maxStreak || 0) >= 30,
      },
    ];
  }, [selectedSkill, analytics]);

  // Add new skill
  const addSkill = () => {
    if (newSkillName.trim()) {
      const newSkill: SkillData = {
        id: Date.now().toString(),
        name: newSkillName.trim(),
        totalHours: 0,
        sessions: [],
        targetHoursPerDay: 2,
        targetMasteryHours: 1000,
      };
      setSkills([...skills, newSkill]);
      setNewSkillName('');
      Alert.alert('Success', 'New skill added!');
    }
  };

  // Add session
  const addSession = () => {
    if (newSessionHours && selectedSkill) {
      const hours = parseFloat(newSessionHours);
      if (hours > 0) {
        const newSession: SessionData = {
          id: Date.now().toString(),
          date: newSessionDate,
          hours,
          skillId: selectedSkillId,
        };
        
        const updatedSkills = skills.map(skill => {
          if (skill.id === selectedSkillId) {
            return {
              ...skill,
              sessions: [...skill.sessions, newSession],
              totalHours: skill.totalHours + hours,
            };
          }
          return skill;
        });
        
        setSkills(updatedSkills);
        setNewSessionHours('');
        Alert.alert('Success', 'Session added!');
      }
    }
  };

  // Delete session
  const deleteSession = (sessionId: string) => {
    Alert.alert(
      'Delete Session',
      'Are you sure you want to delete this session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const sessionToDelete = selectedSkill?.sessions.find(s => s.id === sessionId);
            if (sessionToDelete) {
              const updatedSkills = skills.map(skill => {
                if (skill.id === selectedSkillId) {
                  return {
                    ...skill,
                    sessions: skill.sessions.filter(s => s.id !== sessionId),
                    totalHours: skill.totalHours - sessionToDelete.hours,
                  };
                }
                return skill;
              });
              setSkills(updatedSkills);
            }
          },
        },
      ]
    );
  };

  // Chart data
  const chartData = useMemo(() => {
    if (!analytics) return null;
    
    return {
      labels: analytics.last7Days.map(d => new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' })),
      datasets: [{
        data: analytics.last7Days.map(d => d.hours),
        strokeWidth: 3,
        color: (opacity = 1) => `rgba(52, 152, 219, ${opacity})`,
      }]
    };
  }, [analytics]);

  const chartConfig = {
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    color: (opacity = 1) => `rgba(52, 152, 219, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.7,
    useShadowColorFromDataset: false,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>📊 Skill Tracking Analysis</Text>
        
        {/* Skill Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Skill</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.skillSelector}>
            {skills.map(skill => (
              <TouchableOpacity
                key={skill.id}
                style={[
                  styles.skillButton,
                  selectedSkillId === skill.id && styles.skillButtonActive
                ]}
                onPress={() => setSelectedSkillId(skill.id)}
              >
                <Text style={[
                  styles.skillButtonText,
                  selectedSkillId === skill.id && styles.skillButtonTextActive
                ]}>
                  {skill.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Add New Skill */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add New Skill</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.textInput}
              placeholder="Skill name"
              value={newSkillName}
              onChangeText={setNewSkillName}
            />
            <TouchableOpacity style={styles.addButton} onPress={addSkill}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>

        {selectedSkill && analytics && (
          <>
            {/* Key Stats */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📈 Key Statistics</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{selectedSkill.totalHours.toFixed(1)}</Text>
                  <Text style={styles.statLabel}>Total Hours</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{analytics.currentStreak}</Text>
                  <Text style={styles.statLabel}>Current Streak</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{analytics.maxStreak}</Text>
                  <Text style={styles.statLabel}>Max Streak</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>#{analytics.globalRank}</Text>
                  <Text style={styles.statLabel}>Global Rank</Text>
                </View>
              </View>
            </View>

            {/* Progress */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🎯 Progress to Mastery</Text>
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { width: `${Math.min(analytics.progressToMastery, 100)}%` }
                    ]} 
                  />
                </View>
                <Text style={styles.progressText}>
                  {analytics.progressToMastery.toFixed(1)}% Complete
                </Text>
                <Text style={styles.progressSubtext}>
                  {analytics.remainingHours.toFixed(1)} hours remaining • 
                  {analytics.daysToMastery} days at current pace
                </Text>
              </View>
            </View>

            {/* Weekly Chart */}
            {chartData && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>📊 Last 7 Days</Text>
                <LineChart
                  data={chartData}
                  width={screenWidth - 60}
                  height={220}
                  chartConfig={chartConfig}
                  bezier
                  style={styles.chart}
                />
              </View>
            )}

            {/* Achievements */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🏆 Achievements</Text>
              <View style={styles.achievementsContainer}>
                {achievements.map(achievement => (
                  <View 
                    key={achievement.id} 
                    style={[
                      styles.achievementCard,
                      achievement.unlocked && styles.achievementUnlocked
                    ]}
                  >
                    <Text style={styles.achievementTitle}>
                      {achievement.unlocked ? '🏆' : '🔒'} {achievement.title}
                    </Text>
                    <Text style={styles.achievementDescription}>
                      {achievement.description}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Add Session */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>➕ Add Session</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.textInput}
                  placeholder="Hours"
                  value={newSessionHours}
                  onChangeText={setNewSessionHours}
                  keyboardType="decimal-pad"
                />
                <TextInput
                  style={styles.textInput}
                  placeholder="Date (YYYY-MM-DD)"
                  value={newSessionDate}
                  onChangeText={setNewSessionDate}
                />
                <TouchableOpacity style={styles.addButton} onPress={addSession}>
                  <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Session History */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📅 Session History</Text>
              <View style={styles.sessionsList}>
                {selectedSkill.sessions
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map(session => (
                    <View key={session.id} style={styles.sessionCard}>
                      <View style={styles.sessionInfo}>
                        <Text style={styles.sessionDate}>
                          {new Date(session.date).toLocaleDateString()}
                        </Text>
                        <Text style={styles.sessionHours}>
                          {session.hours} hours
                        </Text>
                      </View>
                      <TouchableOpacity 
                        style={styles.deleteButton}
                        onPress={() => deleteSession(session.id)}
                      >
                        <Text style={styles.deleteButtonText}>🗑️</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040726',
    flexDirection: 'row', 
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  skillSelector: {
    flexDirection: 'row',
  },
  skillButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#ecf0f1',
    borderRadius: 20,
    marginRight: 10,
  },
  skillButtonActive: {
    backgroundColor: '#3498db',
  },
  skillButtonText: {
    color: '#2c3e50',
    fontWeight: '600',
  },
  skillButtonTextActive: {
    color: 'white',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    minWidth: 100,
  },
  addButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },
  statCard: {
    flex: 1,
    minWidth: 120,
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 12,
    backgroundColor: '#ecf0f1',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  progressSubtext: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  chart: {
    borderRadius: 12,
  },
  achievementsContainer: {
    gap: 10,
  },
  achievementCard: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    opacity: 0.6,
  },
  achievementUnlocked: {
    backgroundColor: '#d5f4e6',
    opacity: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  sessionsList: {
    gap: 10,
  },
  sessionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  sessionHours: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  deleteButton: {
    padding: 10,
  },
  deleteButtonText: {
    fontSize: 18,
  },
});

export default SkillTrackingAnalysis;
