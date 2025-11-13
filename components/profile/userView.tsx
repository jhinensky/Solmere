// components/userView.tsx
import { useAuth } from '@/context/AuthContext';
import { logOut } from '@/utils/authService';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const userView: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            const result = await logOut();
            if (result.success) {
              // User will automatically be redirected due to auth state change
              console.log('Successfully logged out');
            } else {
              Alert.alert('Error', result.error || 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  const handleSettings = () => {
    router.push('../setsAndMore/Settings');
  };

  const ProfileOption = ({ 
    icon, 
    title, 
    onPress, 
    color = '#0f6ff8' 
  }: { 
    icon: string; 
    title: string; 
    onPress: () => void; 
    color?: string; 
  }) => (
    <TouchableOpacity style={styles.optionButton} onPress={onPress}>
      <View style={styles.optionContent}>
        <Ionicons name={icon as any} size={24} color={color} />
        <Text style={styles.optionText}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#666" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.settingsButton} onPress={handleSettings}>
        <Ionicons name="settings-outline" size={24} color="#e6f0ff" />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={40} color="#0f6ff8" />
          </View>
          <Text style={styles.welcomeText}>Welcome back!</Text>
          <Text style={styles.emailText}>{user?.email}</Text>
        </View>

        {/* Profile Options */}
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <ProfileOption
              icon="person-outline"
              title="Edit Profile"
              onPress={() => Alert.alert('Coming Soon', 'Edit profile feature coming soon!')}
            />
            <ProfileOption
              icon="notifications-outline"
              title="Notifications"
              onPress={() => Alert.alert('Coming Soon', 'Notification settings coming soon!')}
            />
            <ProfileOption
              icon="shield-checkmark-outline"
              title="Privacy & Security"
              onPress={() => Alert.alert('Coming Soon', 'Privacy settings coming soon!')}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App</Text>
            <ProfileOption
              icon="help-circle-outline"
              title="Help & Support"
              onPress={() => Alert.alert('Support', 'Contact us at support@solmere.com')}
            />
            <ProfileOption
              icon="information-circle-outline"
              title="About"
              onPress={() => Alert.alert('About', 'Solmere - Your time tracking companion')}
            />
          </View>

          <View style={styles.section}>
            <ProfileOption
              icon="log-out-outline"
              title="Sign Out"
              onPress={handleLogout}
              color="#ff4444"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040726',
  },
  settingsButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 1000,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#040726',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#6976a2',
    borderWidth: 2,
  },
  header: {
    alignItems: 'center',
    paddingTop: 120,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#0f6ff8',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e6f0ff',
    marginBottom: 8,
  },
  emailText: {
    fontSize: 16,
    color: '#999',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e6f0ff',
    marginBottom: 16,
    paddingLeft: 4,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1a1a2e',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    color: '#e6f0ff',
    marginLeft: 16,
    fontWeight: '500',
  },
});

export default userView;