export type SplitLayout = 'horizontal' | 'vertical';

export type SplitPreset = '50-50' | '70-30' | '30-70' | '100-0' | '0-100';

export interface AppInstanceConfig {
  id: 'left' | 'right';
  name: string;
  badgeLabel: string;
  badgeColor: 'amber' | 'emerald' | 'blue' | 'purple';
  defaultUrl: string;
  currentUrl: string;
  key: number; // for forcing iframe reload
  isLoading: boolean;
  isMaximized: boolean;
}

export interface ComparisonNote {
  id: string;
  category: string;
  title: string;
  leftStatus: string;
  rightStatus: string;
  verdict: 'improved' | 'regression' | 'identical' | 'pending';
  notes: string;
}
