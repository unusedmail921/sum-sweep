export type TargetStatus = 'neutral' | 'correct' | 'incorrect';

export interface CheckSnapshot {
  rowStatus: boolean[];
  colStatus: boolean[];
}

export interface PersistedGameState {
  dateString: string;
  puzzleNumber: number;
  selectedMask: boolean[][];
  checksLeft: number;
  rowResults: TargetStatus[];
  colResults: TargetStatus[];
  isGameOver: boolean;
  isWin: boolean;
  revealedSolution: boolean;
  checkSnapshots: CheckSnapshot[];
  completedAt?: number;
}

export interface UserStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  bestStreak: number;
  lastPlayedDate?: string;
  lastWonDate?: string;
  checksDistribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
    6: number;
  };
}

export interface UserSettings {
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  themeMode: 'system' | 'light' | 'dark';
  hasSeenTutorial: boolean;
}
