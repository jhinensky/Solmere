import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

type FrequencyType = 'Day' | 'Week' | 'Month';

interface FrequencyPickerProps {
  selectedHour?: string;
  frequencyType?: FrequencyType;
  onHourChange?: (hour: string) => void;
  onFrequencyChange?: (frequency: FrequencyType) => void;
}

interface HourOption {
  value: string;
  label: string;
}

const FrequencyPicker: React.FC<FrequencyPickerProps> = ({ 
  selectedHour = '1', 
  frequencyType = 'Day', 
  onHourChange, 
  onFrequencyChange 
}) => {
  const [internalSelectedHour, setInternalSelectedHour] = useState<string>(selectedHour);
  const [internalFrequencyType, setInternalFrequencyType] = useState<FrequencyType>(frequencyType);
  const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);

  const frequencyOptions: FrequencyType[] = ['Day', 'Week', 'Month'];

  const generateHourOptions = (): HourOption[] => {
    return Array.from({ length: 25 }, (_, i) => ({
      value: i.toString(),
      label: `${i} hr${i !== 1 ? 's' : ''}`,
    }));
  };

  const handleHourChange = (value: string): void => {
    setInternalSelectedHour(value);
    onHourChange?.(value);
  };

  const handleFrequencySelect = (option: FrequencyType): void => {
    setInternalFrequencyType(option);
    setDropdownVisible(false);
    onFrequencyChange?.(option);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Frequency</Text>
      
      <View style={styles.frequencyRow}>
        {/* Hour Picker */}
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={internalSelectedHour}
            onValueChange={handleHourChange}
            style={styles.picker}
            dropdownIconColor="#f47c30"
            mode="dropdown"
          >
            {generateHourOptions().map((option: HourOption) => (
              <Picker.Item 
                key={option.value} 
                label={option.label} 
                value={option.value} 
              />
            ))}
          </Picker>
        </View>

        {/* "per" text */}
        <Text style={styles.perText}>per</Text>

        {/* Custom Dropdown */}
        <View style={styles.dropdownWrapper}>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setDropdownVisible(!dropdownVisible)}
            activeOpacity={0.7}
          >
            <Text style={styles.dropdownButtonText}>{internalFrequencyType}</Text>
            <Text style={styles.dropdownIcon}>⌄</Text>
          </TouchableOpacity>

          {dropdownVisible && (
            <View style={styles.dropdownMenu}>
              {frequencyOptions.map((option: FrequencyType) => (
                <TouchableOpacity
                  key={option}
                  onPress={() => handleFrequencySelect(option)}
                  style={[
                    styles.dropdownOption,
                    option === internalFrequencyType && styles.selectedOption
                  ]}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.dropdownOptionText,
                    option === internalFrequencyType && styles.selectedOptionText
                  ]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  frequencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pickerWrapper: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    marginRight: 12,
  },
  picker: {
    height: 50,
    color: '#333',
  },
  perText: {
    fontSize: 16,
    color: '#666',
    marginHorizontal: 8,
    fontWeight: '500',
  },
  dropdownWrapper: {
    position: 'relative',
    minWidth: 80,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f47c30',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 80,
    shadowColor: '#f47c30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  dropdownButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  dropdownIcon: {
    color: '#fff',
    fontSize: 14,
  },
  dropdownMenu: {
    position: 'absolute',
    top: 55,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    zIndex: 1000,
  },
  dropdownOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedOption: {
    backgroundColor: '#f47c30',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  selectedOptionText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default FrequencyPicker;