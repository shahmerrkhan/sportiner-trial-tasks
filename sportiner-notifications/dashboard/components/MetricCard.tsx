import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Metric } from '../types';

interface MetricCardProps {
  metric: Metric;
}

export default function MetricCard({ metric }: MetricCardProps) {
  const isPositive = metric.change >= 0;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{metric.label}</Text>
      <Text style={styles.value}>{metric.value.toLocaleString()}</Text>
      <Text style={[styles.change, isPositive ? styles.positive : styles.negative]}>
        {isPositive ? '↑' : '↓'} {Math.abs(metric.change)}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    minWidth: 160,
  },
  label: {
    fontSize: 13,
    color: '#6B6B6B',
    marginBottom: 8,
  },
  value: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  change: {
    fontSize: 13,
    fontWeight: '500',
  },
  positive: {
    color: '#1BA37B',
    zIndex: 1,
  },
  negative: {
    color: '#D14343',
  },
});