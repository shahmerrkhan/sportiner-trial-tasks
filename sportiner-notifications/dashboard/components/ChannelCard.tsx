import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Channel } from '../types';

interface ChannelCardProps {
  channel: Channel;
}

export default function ChannelCard({ channel }: ChannelCardProps) {
  const isPositive = channel.change >= 0;

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{channel.name}</Text>
      <Text style={styles.label}>Conversions</Text>
      <Text style={styles.value}>{channel.conversions.toLocaleString()}</Text>
      <Text style={[styles.change, isPositive ? styles.positive : styles.negative]}>
        {isPositive ? '↑' : '↓'} {Math.abs(channel.change)}%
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
    minWidth: 140,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    color: '#6B6B6B',
    marginBottom: 6,
  },
  value: {
    fontSize: 22,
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
  },
  negative: {
    color: '#D14343',
  },
});