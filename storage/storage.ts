import AsyncStorage from '@react-native-async-storage/async-storage';
import { GAME_CONFIG } from '../theme';
import { PersistedGameState, UserStats, UserSettings } from './types';
import { getInitialStats, recordGameResult } from './statsLogic';

const DEFAULT_SETTINGS: UserSettings = {
  hapticsEnabled: true,
  soundEnabled: true,
  themeMode: 'system',
  hasSeenTutorial: false,
};

function getGameStateKey(dateString: string): string {
  return `${GAME_CONFIG.STORAGE_KEYS.GAME_STATE}_${dateString}`;
}

export async function saveGameState(state: PersistedGameState): Promise<void> {
  try {
    const key = getGameStateKey(state.dateString);
    await AsyncStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Graceful fallback
  }
}

export async function loadGameState(dateString: string): Promise<PersistedGameState | null> {
  try {
    const key = getGameStateKey(dateString);
    const data = await AsyncStorage.getItem(key);
    if (!data) return null;
    return JSON.parse(data) as PersistedGameState;
  } catch {
    return null;
  }
}

export async function loadUserStats(): Promise<UserStats> {
  try {
    const data = await AsyncStorage.getItem(GAME_CONFIG.STORAGE_KEYS.STATS);
    if (!data) return getInitialStats();
    return JSON.parse(data) as UserStats;
  } catch {
    return getInitialStats();
  }
}

export async function saveUserStats(stats: UserStats): Promise<void> {
  try {
    await AsyncStorage.setItem(GAME_CONFIG.STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch {
    // Graceful fallback
  }
}

export async function updateAndSaveStats(
  dateString: string,
  isWin: boolean,
  checksUsed: number,
): Promise<UserStats> {
  const currentStats = await loadUserStats();
  const updated = recordGameResult(currentStats, dateString, isWin, checksUsed);
  await saveUserStats(updated);
  return updated;
}

export async function loadUserSettings(): Promise<UserSettings> {
  try {
    const data = await AsyncStorage.getItem(GAME_CONFIG.STORAGE_KEYS.SETTINGS);
    if (!data) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveUserSettings(settings: UserSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(GAME_CONFIG.STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch {
    // Graceful fallback
  }
}
