import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FunnelStep as FunnelStepType } from '../types';

interface FunnelStepProps {
  step: FunnelStepType;
  isFirst: boolean;
}

export default function FunnelStep({ step, isFirst }: FunnelStepProps) {
  return (
    <View style={styles.container}>
      {!isFirst && (
        <Text style={styles.percentage}>{step.percentage}%</Text>
      )}
      <View style={styles.circle}>
        <Text style={styles.circleText}>{step.label[0]}</Text>
      </View>
      <Text style={styles.label}>{step.label}</Text>
      <Text style={styles.value}>{step.value.toLocaleString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
  },
  percentage: {
    fontSize: 12,
    color: '#6B6B6B',
    marginBottom: 6,
  },
  circle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E6F7F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  circleText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2CB5B0',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  label: {
    fontSize: 13,
    color: '#6B6B6B',
    marginBottom: 2,
  },
});