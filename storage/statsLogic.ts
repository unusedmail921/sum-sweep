import { UserStats } from './types';

export function getInitialStats(): UserStats {
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    bestStreak: 0,
    checksDistribution: {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
    },
  };
}

/**
 * Checks whether currentDate is the immediate consecutive calendar day following prevDate.
 * E.g. '2026-12-02' follows '2026-12-01' -> true.
 */
export function isConsecutiveDay(prevDate: string, currentDate: string): boolean {
  if (!prevDate || !currentDate) return false;
  const [y1, m1, d1] = prevDate.split('-').map(Number);
  const [y2, m2, d2] = currentDate.split('-').map(Number);

  const utc1 = Date.UTC(y1, m1 - 1, d1);
  const utc2 = Date.UTC(y2, m2 - 1, d2);

  const diffDays = Math.round((utc2 - utc1) / (24 * 60 * 60 * 1000));
  return diffDays === 1;
}

/**
 * Checks if dateA is chronologically before dateB.
 */
export function isDateBefore(dateA: string, dateB: string): boolean {
  return dateA < dateB;
}

/**
 * Calculates win rate as an integer percentage (0 to 100).
 */
export function calculateWinRate(stats: UserStats): number {
  if (stats.gamesPlayed === 0) return 0;
  return Math.round((stats.gamesWon / stats.gamesPlayed) * 100);
}

/**
 * Pure function that computes updated user stats after completing a game.
 * Handles duplicate plays of the same day and device clock moving backwards gracefully.
 */
export function recordGameResult(
  prevStats: UserStats,
  dateString: string,
  isWin: boolean,
  checksUsed: number,
): UserStats {
  // If this exact day was already recorded as played, do not double-increment gamesPlayed
  if (prevStats.lastPlayedDate === dateString) {
    return prevStats;
  }

  // Graceful clock backwards handling:
  // If the device date is moving backward compared to lastPlayedDate,
  // do not increment gamesPlayed or alter current streaks unpredictably.
  if (prevStats.lastPlayedDate && isDateBefore(dateString, prevStats.lastPlayedDate)) {
    return prevStats;
  }

  const gamesPlayed = prevStats.gamesPlayed + 1;
  const gamesWon = isWin ? prevStats.gamesWon + 1 : prevStats.gamesWon;

  let currentStreak = prevStats.currentStreak;
  let lastWonDate = prevStats.lastWonDate;

  if (isWin) {
    if (!prevStats.lastWonDate) {
      currentStreak = 1;
    } else if (isConsecutiveDay(prevStats.lastWonDate, dateString)) {
      currentStreak = prevStats.currentStreak + 1;
    } else {
      // Skipped at least one day
      currentStreak = 1;
    }
    lastWonDate = dateString;
  } else {
    // Loss resets current streak to 0
    currentStreak = 0;
  }

  const bestStreak = Math.max(prevStats.bestStreak, currentStreak);

  // Update check distribution for wins (valid checks 1-6)
  const checksDistribution = { ...prevStats.checksDistribution };
  if (isWin && checksUsed >= 1 && checksUsed <= 6) {
    const key = checksUsed as 1 | 2 | 3 | 4 | 5 | 6;
    checksDistribution[key] = (checksDistribution[key] || 0) + 1;
  }

  return {
    gamesPlayed,
    gamesWon,
    currentStreak,
    bestStreak,
    lastPlayedDate: dateString,
    lastWonDate,
    checksDistribution,
  };
}
