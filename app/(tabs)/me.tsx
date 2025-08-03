import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Share,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('stats');

  const user = {
    name: 'Jhin Desrosiers',
    email: 'jhin@example.com',
    avatar: 'https://i.pravatar.cc/150?img=12',
    joinDate: 'January 2024',
    bio: 'Passionate learner on a journey to master new skills every day. Currently focusing on coding and design.',
    level: 42,
    totalHours: 1247,
    skillsCount: 8,
    streak: 23,
    rank: 'Skill Master'
  };

  const achievements = [
    { id: 1, name: 'First Steps', description: 'Completed first hour', icon: '🚀', unlocked: true, rarity: 'common' },
    { id: 2, name: 'Dedicated', description: '7 day streak', icon: '🔥', unlocked: true, rarity: 'rare' },
    { id: 3, name: 'Century Club', description: '100 hours practiced', icon: '💯', unlocked: true, rarity: 'epic' },
    { id: 4, name: 'Night Owl', description: 'Practiced after midnight', icon: '🦉', unlocked: true, rarity: 'rare' },
    { id: 5, name: 'Multi-talented', description: '5+ active skills', icon: '🎯', unlocked: true, rarity: 'epic' },
    { id: 6, name: 'Perfectionist', description: 'Hit daily goal 30 days', icon: '⭐', unlocked: false, rarity: 'legendary' },
    { id: 7, name: 'Marathon', description: '1000 hours total', icon: '🏃‍♂️', unlocked: true, rarity: 'legendary' },
    { id: 8, name: 'Social Butterfly', description: 'Share 10 achievements', icon: '🦋', unlocked: false, rarity: 'rare' }
  ];

  const recentActivity = [
    { skill: 'React Development', hours: 2.5, date: 'Today', level: 'Advanced' },
    { skill: 'UI Design', hours: 1.0, date: 'Yesterday', level: 'Intermediate' },
    { skill: 'TypeScript', hours: 3.2, date: '2 days ago', level: 'Expert' }
  ];

  const weeklyData = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 4.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 3.5 },
    { day: 'Fri', hours: 2.1 },
    { day: 'Sat', hours: 5.0 },
    { day: 'Sun', hours: 3.8 }
  ];

  const shareProfile = async () => {
    try {
      await Share.share({
        message: `Check out my skill journey! I've practiced ${user.totalHours} hours across ${user.skillsCount} skills and I'm on a ${user.streak} day streak! 🚀`,
        title: 'My Skill Journey'
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return '#6B7280';
      case 'rare': return '#3B82F6';
      case 'epic': return '#8B5CF6';
      case 'legendary': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => console.log('Logging out…') }
      ]
    );
  };

  const StatCard = ({ title, value, subtitle, icon }: any) => (
    <View style={styles.statCard}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </View>
  );

  const renderStats = () => (
    <View style={styles.tabContent}>
      <View style={styles.statsGrid}>
        <StatCard title="Total Hours" value={user.totalHours.toLocaleString()} subtitle="Lifetime" icon="⏱️" />
        <StatCard title="Active Skills" value={user.skillsCount} subtitle="Learning" icon="🎯" />
        <StatCard title="Current Streak" value={`${user.streak} days`} subtitle="Keep going!" icon="🔥" />
        <StatCard title="Global Rank" value={user.rank} subtitle="Top 5%" icon="🏆" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Progress</Text>
        <View style={styles.weeklyChart}>
          {weeklyData.map((day, index) => (
            <View key={index} style={styles.barContainer}>
              <View style={styles.barBackground}>
                <View 
                  style={[
                    styles.bar, 
                    { height: `${(day.hours / 5) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.dayLabel}>{day.day}</Text>
              <Text style={styles.hoursLabel}>{day.hours}h</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        {recentActivity.map((activity, index) => (
          <View key={index} style={styles.activityItem}>
            <View style={styles.activityMain}>
              <Text style={styles.activitySkill}>{activity.skill}</Text>
              <Text style={styles.activityDate}>{activity.date}</Text>
            </View>
            <View style={styles.activityRight}>
              <Text style={styles.activityHours}>{activity.hours}h</Text>
              <Text style={[styles.activityLevel, { color: '#10B981' }]}>{activity.level}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const renderAchievements = () => (
    <View style={styles.tabContent}>
      <View style={styles.achievementsGrid}>
        {achievements.map((achievement) => (
          <TouchableOpacity
            key={achievement.id}
            style={[
              styles.achievementCard,
              !achievement.unlocked && styles.achievementLocked
            ]}
            onPress={() => achievement.unlocked && shareProfile()}
          >
            <View style={[
              styles.achievementIconContainer,
              { borderColor: getRarityColor(achievement.rarity) }
            ]}>
              <Text style={[
                styles.achievementIcon,
                !achievement.unlocked && styles.lockedIcon
              ]}>
                {achievement.unlocked ? achievement.icon : '🔒'}
              </Text>
            </View>
            <Text style={[
              styles.achievementName,
              !achievement.unlocked && styles.achievementTextLocked
            ]}>
              {achievement.name}
            </Text>
            <Text style={[
              styles.achievementDescription,
              !achievement.unlocked && styles.achievementTextLocked
            ]}>
              {achievement.description}
            </Text>
            <View style={[
              styles.rarityBadge,
              { backgroundColor: getRarityColor(achievement.rarity) }
            ]}>
              <Text style={styles.rarityText}>{achievement.rarity}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header with Profile Info */}
      <LinearGradient
        colors={['#040726', '#101340', '#040726']}
        style={styles.header}
      >
        <View style={styles.profileSection}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.bio}>{user.bio}</Text>
            <Text style={styles.joinDate}>Member since {user.joinDate}</Text>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.shareButton} onPress={shareProfile}>
            <Text style={styles.shareButtonText}>Share Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabNav}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'stats' && styles.activeTab]}
            onPress={() => setActiveTab('stats')}
          >
            <Text style={[styles.tabText, activeTab === 'stats' && styles.activeTabText]}>
              Stats
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'achievements' && styles.activeTab]}
            onPress={() => setActiveTab('achievements')}
          >
            <Text style={[styles.tabText, activeTab === 'achievements' && styles.activeTabText]}>
              Achievements
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Tab Content */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {activeTab === 'stats' ? renderStats() : renderAchievements()}

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Settings</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Export Data</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Support & Feedback</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingText}>Privacy Policy</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040726',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 0,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#e6f0ff',
    marginRight: 15,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    color: '#e6f0ff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#bbbbbb',
    lineHeight: 20,
    marginBottom: 8,
  },
  joinDate: {
    fontSize: 12,
    color: '#888888',
  },
  actionButtons: {
    flexDirection: 'row',
    marginBottom: 25,
    gap: 12,
  },
  shareButton: {
    flex: 1,
    backgroundColor: '#6976a2',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#e6f0ff',
    fontSize: 16,
    fontWeight: '600',
  },
  editButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#6976a2',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#6976a2',
    fontSize: 16,
    fontWeight: '600',
  },
  tabNav: {
    flexDirection: 'row',
    backgroundColor: '#101340',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#e6f0ff',
  },
  tabText: {
    fontSize: 16,
    color: '#bbbbbb',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#040726',
  },
  scrollView: {
    flex: 1,
  },
  tabContent: {
    padding: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    width: (width - 60) / 2,
    backgroundColor: '#101340',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    color: '#e6f0ff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 14,
    color: '#bbbbbb',
    textAlign: 'center',
  },
  statSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 2,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#e6f0ff',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  weeklyChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    backgroundColor: '#101340',
    borderRadius: 16,
    padding: 20,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barBackground: {
    width: 20,
    height: 60,
    backgroundColor: '#3C4671',
    borderRadius: 10,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: '100%',
    backgroundColor: '#6976a2',
    borderRadius: 10,
    minHeight: 4,
  },
  dayLabel: {
    fontSize: 12,
    color: '#bbbbbb',
    marginBottom: 2,
  },
  hoursLabel: {
    fontSize: 10,
    color: '#888888',
  },
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#101340',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  activityMain: {
    flex: 1,
  },
  activitySkill: {
    fontSize: 16,
    color: '#e6f0ff',
    fontWeight: '600',
    marginBottom: 4,
  },
  activityDate: {
    fontSize: 14,
    color: '#888888',
  },
  activityRight: {
    alignItems: 'flex-end',
  },
  activityHours: {
    fontSize: 16,
    color: '#e6f0ff',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  activityLevel: {
    fontSize: 12,
    fontWeight: '600',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  achievementCard: {
    width: (width - 60) / 2,
    backgroundColor: '#101340',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  achievementLocked: {
    opacity: 0.6,
  },
  achievementIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  achievementIcon: {
    fontSize: 24,
  },
  lockedIcon: {
    opacity: 0.5,
  },
  achievementName: {
    fontSize: 14,
    color: '#e6f0ff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 12,
    color: '#bbbbbb',
    textAlign: 'center',
    marginBottom: 8,
  },
  achievementTextLocked: {
    color: '#666666',
  },
  rarityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    position: 'absolute',
    top: 8,
    right: 8,
  },
  rarityText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  settingsSection: {
    padding: 20,
    paddingTop: 0,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#101340',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  settingText: {
    fontSize: 16,
    color: '#e6f0ff',
  },
  settingArrow: {
    fontSize: 20,
    color: '#6976a2',
  },
  logoutButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#f4313f',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: {
    color: '#f4313f',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 100,
  },
});