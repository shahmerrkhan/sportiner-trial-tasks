import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import NotificationPreferencesScreen from './NotificationPreferencesScreen';
import DashboardScreen from './dashboard/DashboardScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'notifications' | 'dashboard'>('dashboard');

  return (
    <View style={styles.wrapper}>
      <View style={styles.nav}>
        <TouchableOpacity
          style={[styles.navButton, currentScreen === 'dashboard' && styles.navButtonActive]}
          onPress={() => setCurrentScreen('dashboard')}
        >
          <Text style={[styles.navText, currentScreen === 'dashboard' && styles.navTextActive]}>
            Dashboard
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navButton, currentScreen === 'notifications' && styles.navButtonActive]}
          onPress={() => setCurrentScreen('notifications')}
        >
          <Text style={[styles.navText, currentScreen === 'notifications' && styles.navTextActive]}>
            Notifications
          </Text>
        </TouchableOpacity>
      </View>

      {currentScreen === 'dashboard' ? <DashboardScreen /> : <NotificationPreferencesScreen />}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  nav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    paddingTop: 40,
    paddingBottom: 8,
    paddingHorizontal: 16,
    gap: 8,
  },
  navButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  navButtonActive: {
    backgroundColor: '#E6F7F6',
  },
  navText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B6B6B',
  },
  navTextActive: {
    color: '#2CB5B0',
    fontWeight: '600',
  },
});