import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import MetricCard from './components/MetricCard';
import FunnelStep from './components/FunnelStep';
import ChannelCard from './components/ChannelCard';
import NotificationForm from './components/NotificationForm';
import { METRICS, FUNNEL_STEPS, CHANNELS } from './mockData';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Sportiner Dashboard</Text>

      <Text style={styles.sectionTitle}>Top 3 Metrics</Text>
      <View style={styles.row}>
        {METRICS.map((metric) => (
          <MetricCard key={metric.label} metric={metric} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>User Funnel / Engagement Points</Text>
      <View style={styles.funnelRow}>
        {FUNNEL_STEPS.map((step, index) => (
          <FunnelStep key={step.label} step={step} isFirst={index === 0} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Top Channels</Text>
      <View style={styles.row}>
        {CHANNELS.map((channel) => (
          <ChannelCard key={channel.name} channel={channel} />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Notification Center</Text>
      <NotificationForm />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  content: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginTop: 24,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  funnelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
});