import { useSkills } from '@/context/skillsContext';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert, Keyboard, Text as RNText, ScrollView, StyleSheet,
  Switch, Text, TextInput,
  TouchableOpacity, TouchableWithoutFeedback, View
} from 'react-native';


const getDynamicStyles = (selectedColor: string) => ({
  selectedBackground: { backgroundColor: selectedColor },
  selectedBorder: { borderColor: selectedColor },
  selectedBottomBorder: { borderBottomColor: selectedColor },
  highlightedBackground: { backgroundColor: selectedColor, opacity: 0.5 },
});

const COLORS = [
  // Original colors (slightly adjusted for better contrast)
  '#ff7e1d', // Vibrant orange
  '#f4313f', // Strong red
  '#feacd5', // Soft pink
  '#32aaff', // Bright sky blue
  '#00a452', // Emerald green
  '#ffce00', // Golden yellow
  '#8251a8', // Royal purple
  
  // New additions
  '#8b572a', // Chocolate brown
  '#d0021b', // Crimson
  '#eb1478', // Hot pink
  '#417505', // Forest green
    '#ff9500', // Tangerine
  '#6a3cb5', // Electric purple

];
export default function Newskill() {
  const router = useRouter();
  const [textWidth, setTextWidth] = useState(40);
  const handlePressWithHaptic = (callback: () => void) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    callback();
  };
  
  // Changed to number instead of string for consistency
  const [selectedHour, setSelectedHour] = useState<number>(1);
  const [customHourInput, setCustomHourInput] = useState<string>('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [frequencyUnit, setFrequencyUnit] = useState('Daily');
  const frequencyOptions = ['Daily', 'Weekly', 'Monthly']; // Fixed 'Montly' typo
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState('#ff7e1d');
  const [note, setNote] = useState('');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const dynamicStyles = getDynamicStyles(selectedColor);

  const { addSkill } = useSkills();
  const [skillName, setskillName] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreateskill = async () => {
    // Validation
    if (!skillName.trim()) {
      Alert.alert('Error', 'Please enter a skill name');
      return;
    }

    if (frequencyUnit === 'Weekly' && selectedDays.length === 0) {
      Alert.alert('Error', 'Please select at least one day for weekly skills');
      return;
    }

    // Validate goal hours
    if (!selectedHour || selectedHour <= 0) {
      Alert.alert('Error', 'Please select a valid goal');
      return;
    }

    try {
      setCreating(true);
      
      const skillData = {
        name: skillName.trim(),
        goalHours: selectedHour, // This is now consistently a number
        frequency: frequencyUnit as 'Daily' | 'Weekly' | 'Monthly',
        selectedDays: frequencyUnit === 'Weekly' ? selectedDays : undefined,
        color: selectedColor,
        note: note.trim(),
        reminderEnabled,
        verifiedHours: 0, // Add this
        manualHours: 0    // Add this
      };

      console.log('Creating skill with data:', skillData); // Debug log
      
      await addSkill(skillData);
      console.log('Skill created successfully');
      
      // Success feedback
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        .catch(console.error);
      
      // Navigate back to home
      router.replace('/');
      
    } catch (error) {
      console.error('Error creating skill:', error);
      Alert.alert('Error', 'Failed to create skill. Please try again.');
    } finally {
      setCreating(false);
    }
  };

  const handleHourSelection = (goalHours: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(console.error);
    
    if (goalHours === '+') {
      setShowCustomInput(true);
      setCustomHourInput('');
    } else {
      const hourValue = parseInt(goalHours);
      setSelectedHour(hourValue);
      setShowCustomInput(false);
    }
  };

  const handleCustomHourSubmit = (text: string) => {
    const num = parseFloat(text);
    if (!isNaN(num) && num > 0) {
      setSelectedHour(num);
      setShowCustomInput(false);
      setCustomHourInput('');
    } else {
      Alert.alert('Error', 'Please enter a valid number greater than 0');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <TouchableOpacity style={styles.closeButton} onPress={() => handlePressWithHaptic(() => { router.replace('/')})}>
          <Text style={styles.closeX}>✕</Text>
        </TouchableOpacity>

        <TouchableWithoutFeedback onPress={Keyboard.dismiss}> 
        <View style={styles.setUp}>
          
          <RNText
            style={[styles.underlineInput, styles.hiddenText]}
            onLayout={(e) => {
              const width = e.nativeEvent.layout.width;
              setTextWidth(Math.max(40, width + 10)); 
            }}
          >
            {skillName || 'ex) Singing'}
          </RNText>

          <TextInput
            style={[styles.underlineInput, dynamicStyles.selectedBottomBorder, { width: textWidth }]}
            placeholder="ex) Singing"
            placeholderTextColor="#aaa"
            value={skillName}
            onChangeText={setskillName}
            maxLength={50}
          />

          <View style={styles.box}>
            <Text style={styles.label}>Goal?</Text>
            <View style={styles.padContainer}>
              {['1', '2', '3', '5', '10', '+'].map((goalHours) => {
                const hourValue = goalHours === '+' ? null : parseInt(goalHours);
                const isSelected = goalHours === '+' ? showCustomInput : hourValue === selectedHour;
                const isBeforeSelected = goalHours !== '+' && 
                                        !showCustomInput && 
                                        hourValue !== null && hourValue < selectedHour;

                return (
                  <TouchableOpacity
                    key={goalHours}
                    style={[
                      styles.padButton,
                      isSelected && [styles.padButtonSelected, dynamicStyles.selectedBackground],
                      isBeforeSelected && [styles.padButtonHighlighted, dynamicStyles.highlightedBackground],
                    ].filter(Boolean)}
                    onPress={() => handleHourSelection(goalHours)}
                  >
                    <Text style={styles.padText}>{goalHours}{goalHours !== '+' && 'h'}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {showCustomInput && (
              <View style={styles.customInputContainer}>
                <TextInput
                  style={[styles.customInput, dynamicStyles.selectedBorder]}
                  keyboardType="numeric"
                  placeholder="Enter hours"
                  placeholderTextColor="#6976a2"
                  value={customHourInput}
                  onChangeText={setCustomHourInput}
                  onSubmitEditing={(e) => handleCustomHourSubmit(e.nativeEvent.text)}
                  autoFocus={true}
                />
                <TouchableOpacity 
                  style={[styles.customSubmitButton, dynamicStyles.selectedBackground]}
                  onPress={() => handleCustomHourSubmit(customHourInput)}
                >
                  <Text style={styles.customSubmitText}>Set Goal</Text>
                </TouchableOpacity>
              </View>
            )}
            
            {/* Display current selection */}
            <View style={styles.currentSelection}>
              <Text style={styles.currentSelectionText}>
                Current Goal: {selectedHour}h
              </Text>
            </View>
          </View>

          <View style={styles.box}>
            <Text style={styles.label}>How Often?</Text>
            <View style={styles.padContainer}>
              {frequencyOptions.map((unit) => {
                const isSelected = unit === frequencyUnit;
                const isBeforeSelected = frequencyOptions.indexOf(unit) < frequencyOptions.indexOf(frequencyUnit);
                return (
                  <TouchableOpacity
                    key={unit}
                    style={[
                      styles.padButton,
                      isSelected && [styles.padButtonSelected, dynamicStyles.selectedBackground],
                      isBeforeSelected && [styles.padButtonHighlighted, dynamicStyles.highlightedBackground],
                    ]}
                    onPress={() => handlePressWithHaptic(() => setFrequencyUnit(unit))}
                  >
                    <Text style={styles.padText}>{unit}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {frequencyUnit === 'Weekly' && (
          <View style={styles.box}>
            <View style={styles.padContainer}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                const isSelected = selectedDays.includes(day);
                return (
                  <TouchableOpacity
                    key={day}
                    style={[
                      styles.padButton,
                      isSelected && [styles.padButtonSelected, dynamicStyles.selectedBackground],
                    ]}
                    onPress={() => handlePressWithHaptic(() => {
                      setSelectedDays((prev) =>
                        prev.includes(day)
                          ? prev.filter((d) => d !== day)
                          : [...prev, day]
                      );
                    })}
                  >
                    <Text style={styles.padText}>{day}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

          <View style={styles.box}>
            <Text style={styles.label}>What Color?</Text>
            <View style={styles.colorContainer}>
              {COLORS.map((color) => {
                const isSelected = color === selectedColor;
                return (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorCircle,
                      { backgroundColor: color },
                      isSelected && styles.colorSelected
                    ]}
                    onPress={() => handlePressWithHaptic(() => setSelectedColor(color))}
                  />
                );
              })}
            </View>
          </View>

          <View style={styles.box}>
            <Text style={styles.label}>Notes</Text>
            <TextInput 
              style={[styles.input, { height: 80 }]} 
              value={note} 
              onChangeText={setNote} 
              multiline 
              placeholder="Any details?" 
              placeholderTextColor="#6976a2" 
              maxLength={200}
            />
          </View>

          <View style={styles.reminderContainer}>
            <Text style={styles.label}>Reminder</Text>
            <Switch
              value={reminderEnabled}
              onValueChange={setReminderEnabled}
              trackColor={{ false: '#6976a2', true: '#6976a2' }}
              thumbColor={reminderEnabled ? '#fff' : '#101340'}
            />
          </View>

        </View>
        </TouchableWithoutFeedback>
      </ScrollView>

      <TouchableOpacity 
        style={[styles.done, dynamicStyles.selectedBackground, creating && styles.doneDisabled]} 
        onPress={handleCreateskill}
        disabled={creating}
      >
        <Text style={styles.doneText}>
          {creating ? 'Creating...' : 'Create Habit'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#040726', 
    padding: 20 
  },
  scrollContainer: {
    paddingBottom: 100,
  },
  setUp: { 
    marginTop: 100 
  },
  
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 10,
    zIndex: 1,
    backgroundColor: '#101340',
    borderRadius: 100,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeX: {
    fontSize: 24,
    color: '#fff',
  },

  underlineInput: {
    borderBottomWidth: 1,
    color: '#fff',
    fontSize: 30,
    marginBottom: 40,
    textAlign: 'center',
    alignSelf: 'center',
    paddingBottom: 8,
  },
  hiddenText: {
    position: 'absolute',
    opacity: 0,
    fontSize: 30,
    padding: 0,
    margin: 0,
  },

  label: {
    color: '#fff',
    marginBottom: 15,
    fontSize: 20,
  },
  input: {
    backgroundColor: '#101340',
    color: '#fff',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  box: {
    backgroundColor: '#040726',
    borderRadius: 20,
    padding: 15,
    marginBottom: 25, 
    borderWidth: 1,
    borderColor: '#101340',
  },

  customInputContainer: {
    marginTop: 15,
    width: '100%',
    alignItems: 'center',
  },
  customInput: {
    width: '80%',
    padding: 12,
    backgroundColor: '#101340',
    color: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    textAlign: 'center',
    marginBottom: 10,
  },
  customSubmitButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 15,
  },
  customSubmitText: {
    color: '#fff',
    fontWeight: '600',
  },
  currentSelection: {
    marginTop: 15,
    alignItems: 'center',
  },
  currentSelectionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    opacity: 0.8,
  },

  padContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 10,
    justifyContent: 'center',
  },
  padButton: {
    backgroundColor: '#101340',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexBasis: '30%',
  },
  padText: {
    color: '#fff',
    fontSize: 16,
  },
  padButtonHighlighted: {
    opacity: 0.5,
  },
  padButtonSelected: {
    transform: [{ scale: 1.2 }],
  },
  
  colorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
    justifyContent: 'center',
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorSelected: {
    borderColor: '#fff',
    transform: [{ scale: 1.2 }],
  },

  reminderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 1,
    marginBottom: 20,
  },

  done: {
    position: 'absolute',
    bottom: 35,
    backgroundColor: '#ff7e1d',
    borderRadius: 20,
    width: '90%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  doneText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  doneDisabled: {
    opacity: 0.5,
  },
});