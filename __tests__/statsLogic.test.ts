import {
  getInitialStats,
  isConsecutiveDay,
  isDateBefore,
  calculateWinRate,
  recordGameResult,
} from '../storage/statsLogic';
import { UserStats } from '../storage/types';

describe('Storage Date & Stats Logic', () => {
  describe('isConsecutiveDay', () => {
    it('returns true for immediate consecutive days', () => {
      expect(isConsecutiveDay('2026-11-28', '2026-11-29')).toBe(true);
      expect(isConsecutiveDay('2026-11-30', '2026-12-01')).toBe(true);
      expect(isConsecutiveDay('2026-12-31', '2027-01-01')).toBe(true);
    });

    it('returns false for non-consecutive days', () => {
      expect(isConsecutiveDay('2026-11-28', '2026-11-30')).toBe(false);
      expect(isConsecutiveDay('2026-11-28', '2026-11-28')).toBe(false);
      expect(isConsecutiveDay('2026-11-29', '2026-11-28')).toBe(false);
    });
  });

  describe('isDateBefore', () => {
    it('correctly compares ISO date strings', () => {
      expect(isDateBefore('2026-11-27', '2026-11-28')).toBe(true);
      expect(isDateBefore('2026-11-28', '2026-11-28')).toBe(false);
      expect(isDateBefore('2026-11-29', '2026-11-28')).toBe(false);
    });
  });

  describe('calculateWinRate', () => {
    it('returns 0 when gamesPlayed is 0', () => {
      const stats = getInitialStats();
      expect(calculateWinRate(stats)).toBe(0);
    });

    it('calculates rounded percentage properly', () => {
      const stats: UserStats = {
        ...getInitialStats(),
        gamesPlayed: 3,
        gamesWon: 2,
      };
      expect(calculateWinRate(stats)).toBe(67);
    });
  });

  describe('recordGameResult', () => {
    it('initializes first win properly', () => {
      const initial = getInitialStats();
      const updated = recordGameResult(initial, '2026-12-01', true, 3);

      expect(updated.gamesPlayed).toBe(1);
      expect(updated.gamesWon).toBe(1);
      expect(updated.currentStreak).toBe(1);
      expect(updated.bestStreak).toBe(1);
      expect(updated.lastPlayedDate).toBe('2026-12-01');
      expect(updated.lastWonDate).toBe('2026-12-01');
      expect(updated.checksDistribution[3]).toBe(1);
    });

    it('increments streak on consecutive day wins', () => {
      let stats = getInitialStats();
      stats = recordGameResult(stats, '2026-12-01', true, 4);
      stats = recordGameResult(stats, '2026-12-02', true, 2);
      stats = recordGameResult(stats, '2026-12-03', true, 5);

      expect(stats.gamesPlayed).toBe(3);
      expect(stats.gamesWon).toBe(3);
      expect(stats.currentStreak).toBe(3);
      expect(stats.bestStreak).toBe(3);
      expect(stats.checksDistribution[4]).toBe(1);
      expect(stats.checksDistribution[2]).toBe(1);
      expect(stats.checksDistribution[5]).toBe(1);
    });

    it('resets current streak to 1 when a day is skipped between wins', () => {
      let stats = getInitialStats();
      stats = recordGameResult(stats, '2026-12-01', true, 3);
      stats = recordGameResult(stats, '2026-12-02', true, 3);
      expect(stats.currentStreak).toBe(2);

      // Skipped 2026-12-03, played 2026-12-04
      stats = recordGameResult(stats, '2026-12-04', true, 3);
      expect(stats.currentStreak).toBe(1);
      expect(stats.bestStreak).toBe(2);
      expect(stats.gamesPlayed).toBe(3);
    });

    it('resets current streak to 0 on game loss while preserving bestStreak', () => {
      let stats = getInitialStats();
      stats = recordGameResult(stats, '2026-12-01', true, 3);
      stats = recordGameResult(stats, '2026-12-02', true, 4);
      expect(stats.currentStreak).toBe(2);
      expect(stats.bestStreak).toBe(2);

      // Lost on 2026-12-03
      stats = recordGameResult(stats, '2026-12-03', false, 6);
      expect(stats.gamesPlayed).toBe(3);
      expect(stats.gamesWon).toBe(2);
      expect(stats.currentStreak).toBe(0);
      expect(stats.bestStreak).toBe(2);
      expect(stats.lastPlayedDate).toBe('2026-12-03');
      expect(stats.lastWonDate).toBe('2026-12-02');
    });

    it('ignores duplicate calls on the same day', () => {
      let stats = getInitialStats();
      stats = recordGameResult(stats, '2026-12-01', true, 3);
      const duplicate = recordGameResult(stats, '2026-12-01', true, 3);

      expect(duplicate).toEqual(stats);
      expect(duplicate.gamesPlayed).toBe(1);
    });

    it('gracefully handles device date moving backward', () => {
      let stats = getInitialStats();
      stats = recordGameResult(stats, '2026-12-05', true, 3);

      // Device date moved backward to 2026-12-02
      const backwardResult = recordGameResult(stats, '2026-12-02', true, 2);
      expect(backwardResult).toEqual(stats);
      expect(backwardResult.gamesPlayed).toBe(1);
      expect(backwardResult.currentStreak).toBe(1);
    });
  });
});
