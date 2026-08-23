// Top 3 metric cards
export interface Metric {
  label: string;
  value: number;
  change: number; // percentage change, e.g. 12.4 means +12.4%
}

// One step in the user funnel
export interface FunnelStep {
  label: string;
  value: number;
  percentage: number; // conversion % from the previous step
}

// One channel card (Reddit, LinkedIn, etc.)
export interface Channel {
  name: string;
  conversions: number;
  change: number;
}

// Send Notification form state
export interface NotificationFormState {
  recipient: string;
  title: string;
  content: string;
}