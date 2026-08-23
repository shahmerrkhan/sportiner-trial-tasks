import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FREQUENCY_OPTIONS } from '../types';

interface FrequencyPickerProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export default function FrequencyPicker({ value, onChange, disabled = false }: FrequencyPickerProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, disabled && styles.labelDisabled]}>
        Max notifications per week
      </Text>
      <View style={styles.optionsRow}>
        {FREQUENCY_OPTIONS.map((option) => {
          const isSelected = value === option;
          return (
            <TouchableOpacity
              key={option}
              onPress={() => onChange(option)}
              disabled={disabled}
              style={[
                styles.pill,
                isSelected && styles.pillSelected,
                disabled && styles.pillDisabled,
              ]}
            >
              <Text
                style={[
                  styles.pillText,
                  isSelected && styles.pillTextSelected,
                  disabled && styles.pillTextDisabled,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  labelDisabled: {
    color: '#A0A0A0',
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2CB5B0',
    backgroundColor: '#FFFFFF',
  },
  pillSelected: {
    backgroundColor: '#2CB5B0',
  },
  pillDisabled: {
    borderColor: '#D0D0D0',
    backgroundColor: '#F5F5F5',
  },
  pillText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2CB5B0',
  },
  pillTextSelected: {
    color: '#FFFFFF',
  },
  pillTextDisabled: {
    color: '#A0A0A0',
  },
});