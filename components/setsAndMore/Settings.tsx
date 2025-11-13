import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter(); // Add this line
  const [showForm, setShowForm] = useState<'signup' | 'login' | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSignUp = () => {
    // Add your sign up logic here
    console.log('Sign up:', { name, email, password });
    // Mock authentication
    setUser({ name, email });
    setIsAuthenticated(true);
    setShowForm(null);
  };

  const handleLogin = () => {
    // Add your login logic here
    console.log('Login:', { email, password });
    // Mock authentication
    setUser({ name: 'User', email });
    setIsAuthenticated(true);
    setShowForm(null);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setEmail('');
    setPassword('');
    setName('');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Check out this amazing time tracking app!',
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share');
    }
  };

  const handleSettings = () => {
    router.push('../../components/Settings');
  };

  const handleAddSkill = () => {
    Alert.alert('Add Skill', 'Feature coming soon!');
  };

  const ActionButton = ({ title, onPress }: { title: string; onPress: () => void }) => (
    <TouchableOpacity style={styles.actionButton} onPress={onPress}>
      <Text style={styles.actionButtonText}>{title}</Text>
    </TouchableOpacity>
  );

  if (isAuthenticated && user) {
    // Authenticated User Profile
    return (
      <ScrollView style={styles.container}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.headerGradient}
        >
          <View style={styles.profileHeader}>
            <Image
              source={{ uri: 'https://via.placeholder.com/80' }}
              style={styles.avatar}
            />
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <ActionButton title="Edit Profile" onPress={() => Alert.alert('Edit Profile')} />
            <ActionButton title="Logout" onPress={handleLogout} />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App</Text>
            <ActionButton title="Settings" onPress={handleSettings} />
            <ActionButton title="Support & Feedback" onPress={() => Alert.alert('Support')} />
            <ActionButton title="Share App" onPress={handleShare} />
            <ActionButton title="Donate" onPress={() => Alert.alert('Donate')} />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Legal</Text>
            <ActionButton title="Privacy Policy" onPress={() => Alert.alert('Privacy Policy')} />
            <ActionButton title="Terms of Service" onPress={() => Alert.alert('Terms')} />
            <ActionButton title="About" onPress={() => Alert.alert('About')} />
          </View>
        </View>
      </ScrollView>
    );
  }

  // Non-authenticated state
  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.headerGradient}
      >
        <View style={styles.authHeader}>
          <Text style={styles.appTitle}>TimeTracker</Text>
          <Text style={styles.appSubtitle}>Track your productivity</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {showForm === null && (
          <View style={styles.authButtons}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => setShowForm('signup')}
            >
              <Text style={styles.primaryButtonText}>Sign Up</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setShowForm('login')}
            >
              <Text style={styles.secondaryButtonText}>Log In</Text>
            </TouchableOpacity>
            
            <Text style={styles.skipText}>
              You can use the app without an account, but signing up saves your data!
            </Text>
          </View>
        )}

        {showForm === 'signup' && (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Create Account</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            
            <TouchableOpacity style={styles.submitButton} onPress={handleSignUp}>
              <Text style={styles.submitButtonText}>Sign Up</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => setShowForm(null)}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
          </View>
        )}

        {showForm === 'login' && (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Welcome Back</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            
            <TouchableOpacity style={styles.submitButton} onPress={handleLogin}>
              <Text style={styles.submitButtonText}>Log In</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => setShowForm(null)}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Always visible actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App</Text>
          <ActionButton title="Settings" onPress={handleSettings} />
          <ActionButton title="Support & Feedback" onPress={() => Alert.alert('Support')} />
          <ActionButton title="Share App" onPress={handleShare} />
          <ActionButton title="Donate" onPress={() => Alert.alert('Donate')} />
          <ActionButton title="Privacy Policy" onPress={() => Alert.alert('Privacy Policy')} />
          <ActionButton title="Terms of Service" onPress={() => Alert.alert('Terms')} />
          <ActionButton title="About" onPress={() => Alert.alert('About')} />
        </View>



      </View>

              <TouchableOpacity style={styles.settingsContainer} onPress={handleAddSkill}>
          <LinearGradient
            colors={['#e6f0ff', '#040726', '#040726', '#e6f0ff']}
            start={{ x: 1, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.plusButton}
          >
            <Text style={styles.plusText}>Settings</Text>
          </LinearGradient>
        </TouchableOpacity>
        
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040726',
  },

  settingsContainer: {
  position: 'absolute',
  top: 50,
  left: 15,
  },
  plusButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },

  headerGradient: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  profileHeader: {
    alignItems: 'center',
  },
  authHeader: {
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: 'white',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  appSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  authButtons: {
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: '#667eea',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#667eea',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: '600',
  },
  skipText: {
    textAlign: 'center',
    color: '#ffffff', // Changed to white for dark background
    fontSize: 14,
    lineHeight: 20,
  },
  formContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  submitButton: {
    backgroundColor: '#667eea',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  backText: {
    color: '#667eea',
    textAlign: 'center',
    fontSize: 16,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff', // Changed to white for dark background
    marginBottom: 15,
  },
  actionButton: {
    backgroundColor: 'rgba(255,255,255,0.1)', // Semi-transparent for dark theme
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  actionButtonText: {
    fontSize: 16,
    color: '#ffffff', // Changed to white for dark background
  },

});