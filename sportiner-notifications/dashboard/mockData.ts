import { Metric, FunnelStep, Channel } from './types';

export const METRICS: Metric[] = [
  { label: 'Weekly Active Players', value: 12458, change: 12.4 },
  { label: 'Games Created', value: 3862, change: 8.7 },
  { label: 'Games Completed', value: 2914, change: 15.3 },
];

export const FUNNEL_STEPS: FunnelStep[] = [
  { label: 'Landing', value: 52341, percentage: 100 },
  { label: 'Signup', value: 14963, percentage: 28.6 },
  { label: 'Profile Setup', value: 9612, percentage: 64.2 },
  { label: 'Join Game', value: 4012, percentage: 41.7 },
  { label: 'Play Again', value: 2405, percentage: 23.9 },
];

export const CHANNELS: Channel[] = [
  { name: 'Reddit', conversions: 1246, change: 14.3 },
  { name: 'Luma', conversions: 932, change: 9.8 },
  { name: 'LinkedIn', conversions: 756, change: 18.6 },
  { name: 'Email', conversions: 612, change: 7.4 },
];