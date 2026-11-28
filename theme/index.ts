export const GAME_CONFIG = {
  GRID_SIZE: 5,
  MAX_CHECKS: 6,
  MIN_MASK_DENSITY: 0.4,
  MAX_MASK_DENSITY: 0.6,
  EPOCH_DATE: '2026-12-01',
  MIN_DIGIT: 1,
  MAX_DIGIT: 9,
  MIN_TOUCH_TARGET: 48,
  STORAGE_KEYS: {
    GAME_STATE: 'sumsweep_game_state_v1',
    STATS: 'sumsweep_stats_v1',
    SETTINGS: 'sumsweep_settings_v1',
  },
} as const;

export type ThemeMode = 'system' | 'light' | 'dark';

export interface ColorPalette {
  background: string;
  surface: string;
  surfaceSubtle: string;
  card: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  borderStrong: string;
  primary: string;
  primaryText: string;
  selectedCell: string;
  selectedCellText: string;
  unselectedCell: string;
  unselectedCellText: string;
  correct: string;
  correctText: string;
  incorrect: string;
  incorrectText: string;
  solutionCell: string;
  solutionCellText: string;
  badgeBg: string;
  badgeText: string;
}

export const lightColors: ColorPalette = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceSubtle: '#F1F5F9',
  card: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  primary: '#2563EB',
  primaryText: '#FFFFFF',
  selectedCell: '#2563EB',
  selectedCellText: '#FFFFFF',
  unselectedCell: '#FFFFFF',
  unselectedCellText: '#0F172A',
  correct: '#16A34A',
  correctText: '#FFFFFF',
  incorrect: '#DC2626',
  incorrectText: '#FFFFFF',
  solutionCell: '#8B5CF6',
  solutionCellText: '#FFFFFF',
  badgeBg: '#E2E8F0',
  badgeText: '#334155',
};

export const darkColors: ColorPalette = {
  background: '#0B0F19',
  surface: '#111827',
  surfaceSubtle: '#1F2937',
  card: '#1F2937',
  text: '#F9FAFB',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  border: '#374151',
  borderStrong: '#4B5563',
  primary: '#3B82F6',
  primaryText: '#FFFFFF',
  selectedCell: '#3B82F6',
  selectedCellText: '#FFFFFF',
  unselectedCell: '#1F2937',
  unselectedCellText: '#F9FAFB',
  correct: '#22C55E',
  correctText: '#052E16',
  incorrect: '#EF4444',
  incorrectText: '#450A0A',
  solutionCell: '#A78BFA',
  solutionCellText: '#2E1065',
  badgeBg: '#374151',
  badgeText: '#E5E7EB',
};
