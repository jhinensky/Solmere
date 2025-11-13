import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Achievement = {
  id: string;
  name: string;
  description: string;
  earned: boolean;
  date: string;
};

type AchievementBadgeProps = {
  achievement: Achievement;
};

export default function AchievementBadge({ achievement }: AchievementBadgeProps) {
  const getBadgeIcon = (id: string) => {
    const icons: Record<string, string> = {
      'first_week': '🎯',
      'consistency_king': '👑',
      'century_club': '💯',
      'marathon_session': '🏃‍♂️',
      'early_bird': '🌅',
      'night_owl': '🦉',
      'perfectionist': '⭐',
      'milestone': '🏆'
    };
    return icons[id] || '🏅';
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <View style={[
      styles.container,
      achievement.earned ? styles.earned : styles.notEarned
    ]}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{getBadgeIcon(achievement.id)}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={[
          styles.name,
          achievement.earned ? styles.earnedText : styles.notEarnedText
        ]}>
          {achievement.name}
        </Text>
        
        <Text style={[
          styles.description,
          achievement.earned ? styles.earnedText : styles.notEarnedText
        ]}>
          {achievement.description}
        </Text>
        
        {achievement.earned && achievement.date && (
          <Text style={styles.date}>
            Earned {formatDate(achievement.date)}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    width: '100%',
  },
  earned: {
    backgroundColor: '#f0f9ff',
    borderColor: '#2a9d8f',
  },
  notEarned: {
    backgroundColor: '#f5f5f5',
    borderColor: '#ddd',
    opacity: 0.6,
  },
  iconContainer: {
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    fontSize: 12,
    marginBottom: 4,
  },
  date: {
    fontSize: 10,
    color: '#2a9d8f',
    fontStyle: 'italic',
  },
  earnedText: {
    color: '#333',
  },
  notEarnedText: {
    color: '#666',
  },
});

