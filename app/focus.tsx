// Fixed FocusSession.js - Auto-saves without dialog, no back button
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSkills } from '../context/skillsContext';

export default function FocusSession() {
  const router = useRouter();
  const { skillId } = useLocalSearchParams();
  const { skills, updateSkill } = useSkills();
  
  // Convert skillId to string and handle the type properly
  const skillIdString = Array.isArray(skillId) ? skillId[0] : skillId?.toString() || '';
  
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);
  
  const skill = skills.find(s => s.id === skillIdString);

  // Auto-save when component unmounts (app exit/navigation)
  useEffect(() => {
    return () => {
      if (seconds > 0) {
        saveSession();
      }
    };
  }, [seconds]);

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

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Auto-save function without dialog
  const saveSession = async () => {
    if (seconds > 0 && skill) {
      try {
        // Convert seconds to decimal hours and add to skill
        const hoursToAdd = seconds / 3600; // This gives decimal hours
        await updateSkill(skillIdString, { 
          verifiedHours: skill.verifiedHours + hoursToAdd 
        });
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
      <View style={styles.container}>
        <Text style={styles.errorText}>Skill not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: skill.color }]}>
      {/* Header - No back button, just skill title */}
      <View style={styles.header}>
        <Text style={styles.skillTitle}>{skill.name}</Text>
      </View>

      {/* Timer Display */}
      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{formatTime(seconds)}</Text>
        <Text style={styles.sessionLabel}>Focus Session</Text>
      </View>

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        {!isActive ? (
          <TouchableOpacity style={styles.startButton} onPress={handleStart}>
            <Text style={styles.buttonText}>Start Focus</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.activeControls}>
            <TouchableOpacity 
              style={[styles.controlButton, isPaused ? styles.resumeButton : styles.pauseButton]} 
              onPress={handlePause}
            >
              <Text style={styles.buttonText}>{isPaused ? 'Resume' : 'Pause'}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.stopButton} onPress={handleEndSession}>
              <Text style={styles.buttonText}>End Focus</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Session Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>Total Hours: {skill.verifiedHours.toFixed(1)}h</Text>
        <Text style={styles.infoText}>Level: {Math.floor(skill.verifiedHours / 10) + 1}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  skillTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#ffffff',
    fontFamily: 'monospace',
  },
  sessionLabel: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 10,
  },
  controlsContainer: {
    paddingHorizontal: 40,
    paddingBottom: 60,
  },
  startButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 20,
    borderRadius: 50,
    alignItems: 'center',
  },
  activeControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  controlButton: {
    flex: 0.45,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  pauseButton: {
    backgroundColor: 'rgba(255,193,7,0.3)',
  },
  resumeButton: {
    backgroundColor: 'rgba(40,167,69,0.3)',
  },
  stopButton: {
    flex: 0.45,
    backgroundColor: 'rgba(220,53,69,0.3)',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  infoContainer: {
    paddingHorizontal: 40,
    paddingBottom: 40,
    alignItems: 'center',
  },
  infoText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
    marginVertical: 2,
  },
  errorText: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
});