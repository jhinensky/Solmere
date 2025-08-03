import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SkillProgressBar({ hoursPracticed }) {
  const percentage = (hoursPracticed / 10000) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {hoursPracticed.toLocaleString()} / 10,000 hours
      </Text>
      <Text style={styles.text}>
        Level: {percentage.toFixed(1)}%
      </Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  text: {
    color: '#bbbbbb',
    fontSize: 14,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    marginTop: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 3,
  },
});