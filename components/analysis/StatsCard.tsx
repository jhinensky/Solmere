import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type StatsCardProps = {
  title: string;
  value: string | number;
  unit?: string;
  backgroundColor?: string;
  textColor?: string;
};

export default function StatsCard({ 
  title, 
  value, 
  unit, 
  backgroundColor = 'white',
  textColor = '#333'
}: StatsCardProps) {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, { color: textColor }]}>{value}</Text>
        {unit && <Text style={[styles.unit, { color: textColor }]}>{unit}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: 80,
    justifyContent: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 8,
    opacity: 0.7,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  unit: {
    fontSize: 12,
    marginLeft: 4,
    opacity: 0.7,
  },
});