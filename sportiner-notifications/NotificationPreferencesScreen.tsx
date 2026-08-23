import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import ToggleRow from './components/ToggleRow';
import FrequencyPicker from './components/FrequencyPicker';
import { NotificationPreferences } from './types';

const DEFAULT_PREFERENCES: NotificationPreferences = {
  masterEnabled: true,
  maxPerWeek: 7,
  gameUpdates: true,
  messages: true,
  newGames: true,
};

export default function NotificationPreferencesScreen() {
  const [preferences, setPreferences] = useState<NotificationPreferences>(DEFAULT_PREFERENCES);
  const [showSuccess, setShowSuccess] = useState(false);

  const controlsDisabled = !preferences.masterEnabled;

  function updatePreference<K extends keyof NotificationPreferences>(
    key: K,
    value: NotificationPreferences[K]
  ) {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  }

  function handleMasterToggle(value: boolean) {
    updatePreference('masterEnabled', value);
  }

  function handleSave() {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Notification Preferences</Text>

      <ToggleRow
        label="Enable Notifications"
        value={preferences.masterEnabled}
        onValueChange={handleMasterToggle}
      />

      <FrequencyPicker
        value={preferences.maxPerWeek}
        onChange={(value) => updatePreference('maxPerWeek', value)}
        disabled={controlsDisabled}
      />

      <ToggleRow
        label="Game Updates"
        value={preferences.gameUpdates}
        onValueChange={(value) => updatePreference('gameUpdates', value)}
        disabled={controlsDisabled}
      />

      <ToggleRow
        label="Messages"
        value={preferences.messages}
        onValueChange={(value) => updatePreference('messages', value)}
        disabled={controlsDisabled}
      />

      <ToggleRow
        label="New Games"
        value={preferences.newGames}
        onValueChange={(value) => updatePreference('newGames', value)}
        disabled={controlsDisabled}
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>

      {showSuccess && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>Preferences saved!</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  saveButton: {
    marginTop: 24,
    backgroundColor: '#2CB5B0',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  successBox: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#E6F7F6',
    alignItems: 'center',
  },
  successText: {
    color: '#2CB5B0',
    fontWeight: '500',
  },
});