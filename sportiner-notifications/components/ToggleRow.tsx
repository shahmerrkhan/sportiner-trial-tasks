import React from 'react';
import {View, Text, Switch, StyleSheet} from 'react-native';

interface ToggleRowProps {
    label: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
    disabled?: boolean;
}

export default function ToggleRow({label, value, onValueChange, disabled = false}: ToggleRowProps) {
    return (
         <View style={[styles.row, disabled && styles.rowDisabled]}>
      <Text style={[styles.label, disabled && styles.labelDisabled]}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ false: '#D1D5DB', true: '#2CB5B0' }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  rowDisabled: {
    opacity: 0.4,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  labelDisabled: {
    color: '#9CA3AF',
  },
});