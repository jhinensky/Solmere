import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSkills } from '@/context/skillsContext';


export default function FocusSession() {
  const router = useRouter();
  const { skillId } = useLocalSearchParams();
  const { skills, addVerifiedHours, getTotalHours: getContextTotalHours } = useSkills();
  
  const skillIdString = Array.isArray(skillId) ? skillId[0] : skillId?.toString() || '';
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true); // Auto-start
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const skill = skills.find(s => s.id === skillIdString);

  // Auto-save when component unmounts (app exit/navigation) - FIXED
  useEffect(() => {
    return () => {
      if (seconds > 0) {
        const hoursToAdd = seconds / 3600;
        addVerifiedHours(skillIdString, hoursToAdd);
      }
    };
  }, []); // No dependency on seconds - only runs on unmount

  // Auto-start timer when component mounts
  useEffect(() => {
    if (isActive && !isPaused) {
      intervalRef.current = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, isPaused]);

  const getTotalHours = () => {
    if (!skill) return 0;
    return getContextTotalHours(skill);
  };

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // FIXED: Simple formatting without double conversion
  const formatTotalHours = (totalHours: number) => {
    const hours = Math.floor(totalHours);
    const minutes = Math.floor((totalHours - hours) * 60);
    const remainingSeconds = Math.floor(((totalHours - hours) * 60 - minutes) * 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m ${remainingSeconds}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    } else {
      return `${remainingSeconds}s`;
    }
  };

  const getProgressPercentage = () => {
    const totalHours = getTotalHours();
    return ((totalHours / 10000) * 100).toFixed(6);
  };

  // FIXED: Only save once when explicitly called
  const saveSession = async () => {
    if (seconds > 0 && skill) {
      try {
        // Convert seconds to decimal hours
        const hoursToAdd = seconds / 3600;
        // Use the proper method that handles daily logs and everything
        await addVerifiedHours(skillIdString, hoursToAdd);
        console.log(`Saved ${hoursToAdd.toFixed(4)} hours to skill ${skill.name}`);
      } catch (error) {
        console.error('Error saving session:', error);
      }
    }
  };

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
  };

  // End session - auto-save and go back
  const handleEndSession = async () => {
    await saveSession();
    resetTimer();
    router.back();
  };

  const resetTimer = () => {
    setSeconds(0);
    setIsActive(false);
    setIsPaused(false);
  };

  if (!skill) {
    return (
      <View style={[styles.container, styles.errorContainer]}>
        <Text style={styles.errorText}>Skill not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: skill.color }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.skillTitle}>{skill.name}</Text>
        <Text style={styles.sessionLabel}>Focus Session</Text>
      </View>

      {/* Timer Display */}
      <View style={styles.timerContainer}>
        <View style={styles.timerBox}>
          <Text style={styles.timerText}>{formatTime(seconds)}</Text>
          <View style={styles.timerUnderline} />
          <View style={styles.statusContainer}>
            <View style={[
              styles.statusDot, 
              isActive && !isPaused ? styles.activeDot : styles.pausedDot
            ]} />
            <Text style={styles.statusText}>
              {!isActive ? 'Ready' : isPaused ? 'Paused' : 'Focus Mode'}
            </Text>
          </View>
        </View>
      </View>

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        {!isActive ? (
          <TouchableOpacity style={[styles.controlButton, styles.resumeButton]} onPress={handleStart}>
            <Text style={styles.buttonText}>Start Focus</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity 
              style={[styles.controlButton, isPaused ? styles.resumeButton : styles.pauseButton]} 
              onPress={handlePause}
            >
              <Text style={styles.buttonText}>{isPaused ? 'Resume' : 'Pause'}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.endButton} onPress={handleEndSession}>
              <Text style={styles.buttonText}>End Focus</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Stats Container */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Total Hours</Text>
          <Text style={styles.statValue}>{formatTotalHours(getTotalHours())}</Text>
        </View>
        
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Till Mastery</Text>
          <Text style={styles.statValue}>{getProgressPercentage()}%</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  errorContainer: {
    backgroundColor: '#040726',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 30,
    zIndex: 1,
  },
  skillTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  sessionLabel: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  timerBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    elevation: 8,
  },
  timerText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'monospace',
  },
  timerUnderline: {
    width: '80%',
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginTop: 10,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  activeDot: {
    backgroundColor: '#00ff88',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  pausedDot: {
    backgroundColor: '#ffaa00',
    shadowColor: '#ffaa00',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  statusText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    fontWeight: '600',
  },
  controlsContainer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
    zIndex: 1,
  },
  controlButton: {
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
    shadowRadius: 4,
    elevation: 4,
  },
  pauseButton: {
    backgroundColor: 'rgba(255,193,7,0.3)',
  },
  resumeButton: {
    backgroundColor: 'rgba(40,167,69,0.3)',
  },
  endButton: {
    backgroundColor: 'rgba(220,53,69,0.3)',
    borderWidth: 2,
    borderColor: 'rgba(220,53,69,0.6)',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 30,
    zIndex: 1,
  },
  statBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    flex: 0.45,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  errorText: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
  },
});