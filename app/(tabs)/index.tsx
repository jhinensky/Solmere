import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { quotes } from '../../assets/quotes';
import { useSkills } from '../../context/skillsContext';
import {
  getHoursToNextLevel,
  getLevelDataByHours,
  getNextLevel,
  getProgressToNextLevel,
} from '../../utils/levels';
import { Skill } from '../../utils/skillStorage';
import { SkillActionsModal } from '../skillHelpers/SkillActionsModal';

export default function HomeScreen() {
  const router = useRouter();
  const { 
    skills, 
    loading, 
    deleteSkill, 
    addManualHours, 
    getTodaysHours,
    getTotalHours
  } = useSkills();
  
  // Does calculations on a memo as opposed to doing it on every render 
  const dailyQuote = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
  }, []);

  // States.
  // which skill you tapped on. Current value, set fuction.
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [modalVisible, makeModalVisible] = useState(false);
  const [manualHoursVisible, setManualHoursVisible] = useState(false);
  const [manInputHours, setManInputHours] = useState('');
  const [manInputMinutes, setManInputMinutes] = useState('');

  // Helper functions - Updated for new level system
  const getProgressToNextLevelFixed = (hoursPracticed: number): number => {
    return getProgressToNextLevel(hoursPracticed);
  };

  const getHoursRemainingFixed = (hoursPracticed: number): number => {
    return getHoursToNextLevel(hoursPracticed);
  };

  // FIXED: Today's hours calculation
  const getActualTodaysHours = (skill: Skill): number => {
    // If getTodaysHours from context works, use it. Otherwise return 0
    try {
      return getTodaysHours ? getTodaysHours(skill) : 0;
    } catch (error) {
      console.log('getTodaysHours not working, returning 0');
      return 0;
    }
  };

  // Improved time formatting function
  const formatHours = (hoursDecimal: number): string => {
    const totalMinutes = Math.round(hoursDecimal * 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours > 0 && minutes > 0) {
      return `${hours}h:${minutes}m`;
    } else if (hours > 0) {
      return `${hours}h`;
    } else if (minutes > 0) {
      return `${minutes}m`;
    } else {
      return '0m';
    }
  };

  const formatTimeLeft = (hoursDecimal: number): string => {
    const totalSeconds = Math.ceil(hoursDecimal * 3600);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${seconds}s`;
    return `${seconds}s`;
  };

  const handleFocus = (skillId: string) => {
    router.push(`../skillHelpers/focus?skillId=${skillId}`);
  };
  
  const handleSkillCardPress = (skillId: string) => {
    const skillToSelect = skills.find(skill => skill.id === skillId) || null;
    setSelectedSkill(skillToSelect);
    makeModalVisible(true);
  };

  const handleCloseModal = () => makeModalVisible(false);

  const handleAddSkill = () => {
    router.push('../skillHelpers/newSkill');
  };

  const handleEdit = () => {
    if (selectedSkill) {
      makeModalVisible(false);
      router.push(`../skillHelpers/editSkill?skillId=${selectedSkill.id}`);
    }
  };

  const handleDeleteSkill = async () => {
    if (selectedSkill) {
      try {
        await deleteSkill(selectedSkill.id);
        makeModalVisible(false);
        setSelectedSkill(null);
      } catch (error) {
        console.error('Error deleting skill:', error);
      }
    }
  };

  const handleManualHours = () => {
    makeModalVisible(false);
    setManualHoursVisible(true);
    setManInputHours('');
    setManInputMinutes('');
  };

  const handleAddManualHours = async () => {
    if (!selectedSkill) return;

    const hours = parseInt(manInputHours) || 0;
    const minutes = parseInt(manInputMinutes) || 0;

    if (hours === 0 && minutes === 0) {
      Alert.alert('Invalid Input', 'Please enter at least some time.');
      return;
    }

    const totalDecimal = hours + minutes / 60;

    try {
      await addManualHours(selectedSkill.id, totalDecimal);
      setManualHoursVisible(false);
      setManInputHours('');
      setManInputMinutes('');
      setSelectedSkill(null);
    } catch (error) {
      console.error('Error adding manual hours:', error);
      Alert.alert('Error', 'Failed to add manual hours. Please try again.');
    }
  };

  // Render loading state
  if (loading) {
    return (
      <View style={styles.container}>
        {/* Decorative Lines */}
        <View style={styles.decorativeLines}>
          <View style={[styles.line, styles.line1]} />
          <View style={[styles.line, styles.line2]} />
          <View style={[styles.line, styles.line3]} />
          <View style={[styles.line, styles.line4]} />
          <View style={[styles.line, styles.line5]} />
        </View>
        
        {/* Title Container - spans full width over lines */}
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>Solmere</Text>
        </View>
        
        <View style={styles.contentContainer}>
          <View style={styles.centeredContainer}>
            <Text style={styles.messageText}>Loading...</Text>
          </View>
        </View>
      </View>
    );
  }

  // Render empty state
  if (skills.length === 0) {
    return (
      <View style={styles.container}>
        {/* Decorative Lines */}
        <View style={styles.decorativeLines}>
          <View style={[styles.line, styles.line1]} />
          <View style={[styles.line, styles.line2]} />
          <View style={[styles.line, styles.line3]} />
          <View style={[styles.line, styles.line4]} />
          <View style={[styles.line, styles.line5]} />
        </View>
        
        <View style={styles.contentContainer}>
          <View style={styles.centeredContainer}>
            <Text style={styles.messageText}>Action cures anxiety. Tap + to start.</Text>
          </View>
          
          {/* Single consistent plus button */}
          <TouchableOpacity style={styles.plusButtonContainer} onPress={handleAddSkill}>
            <LinearGradient
              colors={['#FFD700', '#ff7e1d', '#FFD700']}
              style={styles.sun}
            >
              <View style={styles.sunCore} />
              <Text style={[styles.plusText, { position: 'absolute' }]}>＋</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.decorativeLines}>
        <View style={styles.quoteSun} />
        <View style={[styles.line, styles.line1]} />
        <View style={[styles.line, styles.line2]} />
        <View style={[styles.line, styles.line3]} />
        <View style={[styles.line, styles.line4]} />
        <View style={[styles.line, styles.line5]} />
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Solmere</Text>
      </View>

      <View style={styles.contentContainer}>
        <ScrollView contentContainerStyle={styles.skillsContainer} showsVerticalScrollIndicator={false}>

          <View style={styles.quoteSection}>
            <Text style={styles.quoteText}>{dailyQuote}</Text>
          </View>

          {skills.map((skill) => {
            const totalHours = getTotalHours(skill);
            const currentLevelData = getLevelDataByHours(totalHours);
            const nextLevelData = getNextLevel(currentLevelData.level);
            const progress = getProgressToNextLevelFixed(totalHours);
            const timeRemaining = getHoursRemainingFixed(totalHours);
            const todaysHours = getActualTodaysHours(skill);

            console.log(`Skill: ${skill.name}`);
            console.log(`- Verified: ${skill.verifiedHours}, Manual: ${skill.manualHours}`);
            console.log(`- Total calculated: ${totalHours}`);
            console.log(`- Level: ${currentLevelData.level} (${currentLevelData.title})`);

            return (
              <TouchableOpacity 
                key={skill.id} 
                onPress={() => handleSkillCardPress(skill.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.skillBox, { backgroundColor: "#101340" }]}>
                  <View style={styles.skillHeader}>
                    <View style={styles.skillInfo}>
                      <Text style={styles.skillTitle}>{skill.name}</Text>
                      <Text style={styles.skillDescription}>
                        <Text style={styles.totalHours}>{formatHours(totalHours)}</Text>
                        <Text style={[styles.levelTitle, { color: skill.color }]}>
                          {' • '}{currentLevelData.title}
                        </Text>
                      </Text>
                      <View style={styles.hoursBreakdown}>
                        <Text style={styles.hoursBreakdownText}>
                          Verified: {formatHours(skill.verifiedHours)} • Manual: {formatHours(skill.manualHours)}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity 
                      style={[styles.hoursButton, { backgroundColor: skill.color }]}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleFocus(skill.id);
                      }}
                      activeOpacity={0.7}
                    >                    
                      <Text style={styles.FocusText}>FOCUS</Text>
                      {skill.goalHours && skill.goalHours > 0 ? (
                        <>
                          <Text style={styles.hoursTop}>
                            {formatHours(todaysHours)}
                          </Text>
                          <View style={styles.divider} />
                          <Text style={styles.hoursTop}>
                            {formatHours(skill.goalHours)}
                          </Text>
                        </>
                      ) : (
                        <>
                          {/* No daily goal set - just show total hours */}
                          <Text style={styles.hoursTop}>{formatHours(totalHours)}</Text>
                          <View style={styles.divider} />
                          <Text style={styles.hoursBottom}>total</Text>
                        </>
                      )}
                    </TouchableOpacity>
                  </View>

                  {/* Level Info */}
                  <View style={styles.levelRow}>
                    <Text style={styles.levelText}>
                      Lv.{currentLevelData.level} {currentLevelData.title}
                    </Text>
                    <Text style={styles.levelText}>
                      {nextLevelData ? `Lv.${nextLevelData.level} ${nextLevelData.title}` : 'MAX LEVEL'}
                    </Text>
                  </View>

                  {/* Level Progress Bar */}
                  <View style={styles.progressWrapper}>
                    <View style={styles.progressContainer}>
                      <Progress.Bar
                        progress={progress}
                        width={290}
                        color={skill.color }
                        unfilledColor="#3C4671"
                        borderWidth={0}
                        height={16}
                        borderRadius={8}
                      />
                      <View style={styles.progressOverlay}>
                        <Text style={styles.progressText}>
                          {Math.round(progress * 100)}%
                        </Text>
                        <Text style={styles.progressText}>
                          {formatTimeLeft(timeRemaining)} left
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {selectedSkill && (
          <SkillActionsModal
            visible={modalVisible}
            skill={{
              ...selectedSkill,
              goalHours: selectedSkill.goalHours || 0,
            }}
            onClose={handleCloseModal}
            onEdit={handleEdit}
            onManualHours={handleManualHours}
            onDelete={handleDeleteSkill}
          />
        )}

        {/* Manual Hours Modal */}
        {manualHoursVisible && selectedSkill && (
          <View style={styles.manualHoursOverlay}>
            <View style={styles.manualHoursModal}>
              <Text style={styles.manualHoursTitle}>Manual Entry</Text>
              <Text style={styles.manualHoursSubtitle}>{selectedSkill.name}</Text>
              
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.hoursInput}
                  value={manInputHours}
                  onChangeText={setManInputHours}
                  placeholder="00"
                  placeholderTextColor="#666"
                  keyboardType="number-pad"
                />
                <Text style={styles.hoursLabel}>hours</Text>

                <TextInput
                  style={[styles.hoursInput, { marginLeft: 12 }]}
                  value={manInputMinutes}
                  onChangeText={setManInputMinutes}
                  placeholder="00"
                  placeholderTextColor="#666"
                  keyboardType="number-pad"
                />
                <Text style={styles.hoursLabel}>minutes</Text>
              </View>

              <View style={styles.manualHoursButtons}>
                <TouchableOpacity 
                  style={styles.cancelManualButton}
                  onPress={() => {
                    setManualHoursVisible(false);
                    setManInputHours('');
                    setManInputMinutes('');
                  }}
                >
                  <Text style={styles.cancelManualText}>Cancel</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.addManualButton}
                  onPress={handleAddManualHours}
                >
                  <Text style={styles.addManualText}>Add Entry</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        <TouchableOpacity style={styles.plusButtonContainer} onPress={handleAddSkill}>
          <LinearGradient
            colors={['#FFD700', '#ff7e1d', '#FFD700']}
            style={styles.sun}
          >
            <View style={styles.sunCore} />
            <Text style={[styles.plusText, { position: 'absolute' }]}>＋</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040726',
    flexDirection: 'row', 
  },
  
  decorativeLines: {
    position: 'absolute',
    left: 0,
    top: 100, 
    bottom: 0,
    width: 25,
    zIndex: 0,
  },
  line: {
    position: 'absolute',
    width: 3,
    borderRadius: 1.5,
  },
  line1: {
    backgroundColor: '#1a0033',
    height: '100%',
    left: 2,
  },
  line2: {
    backgroundColor: '#4a0e4e',
    height: '90%',
    top: '0%',
    left: 7,
  },
  line3: {
    backgroundColor: '#8b2635',
    height: '80%',
    top: '0%',
    left: 12,
  },
  line4: {
    backgroundColor: '#d2691e',
    height: '70%',
    top: '0%',
    left: 17,
  },
  line5: {
    backgroundColor: '#ffd700',
    height: '60%',
    top: '0%',
    left: 22,
  },
  
  contentContainer: {
    flex: 1,
    marginLeft: 30,
    marginTop: 100, 
  },
  
  titleContainer: {
    position: 'absolute', 
    top: 10,
    left: 0,
    right: 0, 
    zIndex: 10, 
    backgroundColor: '#040726',
    height: 90,
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#6976a280',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e6f0ff',
    marginTop: 30,
  },
  quoteSection: {
    marginBottom: 30,
    position: 'relative', 
  },

  quoteSun: {
    position: 'absolute',
    top: 50,
    marginTop: -20, 
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#ffd700',
    shadowColor: '#ffd700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: '#ffed4e',
  },

  quoteText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#e6f0ff',
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageText: {
    color: '#e6f0ff',
    fontSize: 20,
    textAlign: 'center',
  },
  skillsContainer: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  skillBox: {
    padding: 16,
    borderRadius: 20,
    marginBottom: 20,
    minHeight: 130,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  skillInfo: {
    flex: 1,
  },
  skillTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  totalHours: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  levelTitle: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  skillDescription: {
    fontSize: 14,
    color: '#bbbbbb',
    marginBottom: 2,
  },
  hoursBreakdown: {
    marginTop: 2,
  },
  hoursBreakdownText: {
    fontSize: 11,
    color: '#cccccc',
    opacity: 0.8,
  },
  hoursButton: {
    width: 110,
    height: 60,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6,
  },
  hoursTop: {
    color: '#e6f0ff',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  divider: {
    height: 1,
    width: '80%',
    backgroundColor: 'rgba(230,240,255,0.5)',
    marginVertical: 2,
  },
  hoursBottom: {
    color: '#e6f0ff',
    fontSize: 9,
    opacity: 0.8,
    textAlign: 'center',
  },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  levelText: {
    fontSize: 9,
    color: '#e6f0ff',
    opacity: 0.8,
  },
  progressWrapper: {
    marginTop: 4,
  },
  progressContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  progressOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  progressText: {
    color: '#e6f0ff',
    fontSize: 9,
    fontWeight: '600',
  },
  FocusText: {
    color: '#e6f0ff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  
  manualHoursOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  manualHoursModal: {
    backgroundColor: '#040726',
    borderRadius: 20,
    padding: 24,
    margin: 20,
    minWidth: 280,
    borderWidth: 1,
    borderColor: '#6976a2',
  },
  manualHoursTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e6f0ff',
    textAlign: 'center',
    marginBottom: 4,
  },
  manualHoursSubtitle: {
    fontSize: 15,
    color: '#e6f0ff',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f0ff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
  },
  hoursInput: {
    flex: 1,
    fontSize: 18,
    color: '#040726',
    textAlign: 'center',
  },
  hoursLabel: {
    fontSize: 16,
    color: '#bbbbbb',
    marginLeft: 8,
  },
  manualHoursButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelManualButton: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginRight: 8,
  },
  cancelManualText: {
    color: '#e6f0ff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  addManualButton: {
    flex: 1,
    backgroundColor: '#6976a2',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginLeft: -5,
  },
  addManualText: {
    color: '#e6f0ff',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  plusButtonContainer: {
    position: 'absolute',
    bottom: 50,
    right: 30,
    borderRadius: 30,
    shadowColor: '#e6f0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  sun: {
    backgroundColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
    borderRadius: 30,
    width: 70,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sunCore: {
    width: 50,
    height: 50, 
    borderRadius: 30, 
    backgroundColor: '#FFED4E',
  },
  plusText: {
    fontSize: 30,
    color: '#ff7e1d',
    fontWeight: 'bold',
    textShadowColor: '#040726',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});