// components/profile/nonUserView.tsx
import { signIn, signUp } from '@/utils/authService';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function NonUserView() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{email?: string, password?: string}>({});
  const router = useRouter();

  // Email validation
  const validateEmail = (email: string): string | null => {
    const trimmed = email.trim();
    if (!trimmed) return 'Email is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return 'Please enter a valid email address';
    
    return null;
  };

  // Password validation
  const validatePassword = (password: string, isSignUp: boolean): string | null => {
    if (!password) return 'Password is required';
    
    if (isSignUp && password.length < 6) {
      return 'Password must be at least 6 characters';
    }
    
    return null;
  };

  // Convert Firebase error codes to user-friendly messages
  const getErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
      case 'auth/invalid-email':
        return 'Please enter a valid email address';
      case 'auth/user-not-found':
        return 'No account found with this email';
      case 'auth/wrong-password':
        return 'Incorrect password';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later';
      default:
        return 'An error occurred. Please try again';
    }
  };

  const handleAuth = async () => {
    setErrors({});

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password, !isLogin);

    if (emailError || passwordError) {
      setErrors({
        email: emailError || undefined,
        password: passwordError || undefined,
      });
      return;
    }

    setLoading(true);
    
    try {
      const result = isLogin 
        ? await signIn(email.trim(), password)
        : await signUp(email.trim(), password);

      if (result.success) {
        console.log('Authentication successful');
        setEmail('');
        setPassword('');
        setErrors({});
      } else {
        const errorCode = result.error?.includes('auth/') 
          ? result.error.split(' ')[1].replace('(', '').replace(')', '')
          : '';
        
        const userMessage = getErrorMessage(errorCode);
        Alert.alert('Error', userMessage);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setEmail('');
    setPassword('');
    setErrors({});
  };

  const handleSettings = () => {
    router.push('../setsAndMore/Settings');
  };

  const ActionButton = ({ title, onPress, color = '#040726' }: { 
    title: string; 
    onPress: () => void; 
    color?: string; 
  }) => (
    <TouchableOpacity style={[styles.actionButton, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.actionButtonText}>{title}</Text>
    </TouchableOpacity>
  );

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Check out this amazing time tracking app!',
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.settingsButtonn} onPress={handleSettings}>
        <Ionicons name="settings-outline" size={24} color="#e6f0ff" />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.sunriseHeader}>
          <View style={styles.arcsContainer}>
            <View style={[styles.arc, styles.arc1]} />
            <View style={[styles.arc, styles.arc2]} />
            <View style={[styles.arc, styles.arc3]} />
            <View style={[styles.arc, styles.arc4]} />
            <View style={[styles.arc, styles.arc5]} />
          </View>

          <View style={styles.sunContainer}>
            <LinearGradient
              colors={['#FFD700', '#FFA500', '#FFD700']}
              style={styles.sun}
            >
              <View style={styles.sunCore} />
            </LinearGradient>
          </View>

          <View style={styles.titleContainer}>
            <Text style={styles.appTitle}>Solmere</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Auth Form */}
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="Email"
                placeholderTextColor="#666"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors(prev => ({...prev, email: undefined}));
                  }
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder={isLogin ? "Password" : "Password (6+ characters)"}
                placeholderTextColor="#666"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) {
                    setErrors(prev => ({...prev, password: undefined}));
                  }
                }}
                secureTextEntry
                autoCapitalize="none"
                editable={!loading}
              />
              {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            </View>
            
            <TouchableOpacity 
              style={[styles.authButton, loading && styles.authButtonDisabled]} 
              onPress={handleAuth}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.authButtonText}>
                  {isLogin ? 'Sign In' : 'Sign Up'}
                </Text>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.toggleButton} 
              onPress={toggleMode}
              disabled={loading}
            >
              <Text style={[styles.toggleButtonText, loading && styles.toggleButtonTextDisabled]}>
                {isLogin 
                  ? "Don't have an account? Sign Up" 
                  : "Already have an account? Sign In"
                }
              </Text>
            </TouchableOpacity>
          </View>

          {/* Premium Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Unlock Premium</Text>
            
            {/* Lifetime Purchase Option */}
            <TouchableOpacity 
              style={[styles.premiumCard, styles.premiumLifetime]}
              onPress={() => handlePurchase('lifetime')}
            >
              <View style={styles.premiumBadge}>
                <Text style={styles.premiumBadgeText}>BEST VALUE</Text>
              </View>
              <Text style={styles.premiumTitle}>Lifetime Access</Text>
              <Text style={styles.premiumPrice}>$19.99</Text>
              <Text style={styles.premiumFeatures}>• Track unlimited skills</Text>
              <Text style={styles.premiumFeatures}>• Manual entries count for ranked</Text>
              <Text style={styles.premiumFeatures}>• Unlock your full potential</Text>
              <Text style={styles.premiumFeatures}>• Export your data to a CSV File</Text>
            </TouchableOpacity>

            {/* Yearly Subscription Option */}
            <TouchableOpacity 
              style={[styles.premiumCard, styles.premiumMonthly]}
              onPress={() => handlePurchase('yearly')}
            >
              <Text style={styles.premiumTitle}>Yearly Pro</Text>
              <Text style={styles.premiumPrice}>$4.99</Text>
              <Text style={styles.premiumFeatures}>• Full feature access</Text>
              <Text style={styles.premiumFeatures}>• Cancel anytime</Text>
            </TouchableOpacity>
          </View>
          
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040726',
  },
  settingsButtonn: {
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
  sunriseHeader: {
    height: 300,
    backgroundColor: '#040726',
    position: 'relative',
    overflow: 'hidden',
  },
  arcsContainer: {
    position: 'absolute',
    top: 30,
    left: '50%',
    transform: [{ translateX: -200 }],
    width: 400,
    height: 200,
  },
  arc: {
    position: 'absolute',
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
    borderBottomWidth: 0,
  },
  arc1: {
    width: 400,
    height: 200,
    backgroundColor: '#1a0033', 
    bottom: 0,
  },
  arc2: {
    width: 320,
    height: 160,
    backgroundColor: '#4a0e4e',
    bottom: 0,
    left: 40,
  },
  arc3: {
    width: 240,
    height: 120,
    backgroundColor: '#8b2635', 
    bottom: 0,
    left: 80,
  },
  arc4: {
    width: 160,
    height: 80,
    backgroundColor: '#d2691e', 
    bottom: 0,
    left: 120,
  },
  arc5: {
    width: 80,
    height: 40,
    backgroundColor: '#ffd700',
    bottom: 0,
    left: 160,
  },
  sunContainer: {
    position: 'absolute',
    top: 180,
    left: '50%',
    transform: [{ translateX: -43 }],
    zIndex: 10,
  },
  sun: {
    width: 90,
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  sunCore: {
    width: 60,
    height: 60, 
    borderRadius: 30, 
    backgroundColor: '#FFED4E',
  },
  titleContainer: {
    top: 265,
    alignItems: 'center',
    zIndex: 30,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#e6f0ff',
    marginBottom: 5,
  },
  content: {
    padding: 20,
  },
  form: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#1a1a2e',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    color: '#e6f0ff',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  authButton: {
    backgroundColor: '#0f6ff8',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 5,
  },
  authButtonDisabled: {
    backgroundColor: '#666',
  },
  authButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  toggleButton: {
    alignItems: 'center',
  },
  toggleButtonText: {
    color: '#0f6ff8',
    fontSize: 14,
  },
  toggleButtonTextDisabled: {
    color: '#666',
  },
  section: {
    marginTop: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: 'white',
    marginBottom: 10,
    paddingLeft: 4,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginHorizontal: 4,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#e6f0ff',
    fontWeight: '500',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 1,
  },
















  premiumCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
},
premiumLifetime: {
    borderColor: '#fead00',
},
premiumMonthly: {
    borderColor: '#0f6ff8',
},
premiumBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#fead00',
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderBottomLeftRadius: 8,
},
premiumBadgeText: {
    color: '#040726',
    fontSize: 12,
    fontWeight: '800',
},
premiumTitle: {
    color: '#e6f0ff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
},
premiumPrice: {
    color: '#fead00',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
},
premiumFeatures: {
    color: '#b8c1ec',
    fontSize: 14,
    marginBottom: 8,
},
trialButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#6976a2',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
},
trialButtonText: {
    color: '#e6f0ff',
    fontSize: 16,
    fontWeight: '600',
},
});