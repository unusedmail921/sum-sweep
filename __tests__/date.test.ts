import { getLocalDateString, getMsUntilLocalMidnight, formatCountdown } from '../utils/date';

describe('Date Utilities', () => {
  it('formats dates to local YYYY-MM-DD', () => {
    const fixedDate = new Date(2026, 10, 28, 15, 30); // Note month is 0-indexed: 10 = Nov
    expect(getLocalDateString(fixedDate)).toBe('2026-11-28');
  });

  it('calculates remaining milliseconds until local midnight', () => {
    const timeBeforeMidnight = new Date(2026, 10, 28, 23, 0, 0); // 1 hour before midnight
    const ms = getMsUntilLocalMidnight(timeBeforeMidnight);
    expect(ms).toBe(3600 * 1000);
  });

  it('formats milliseconds to HH:MM:SS countdown', () => {
    expect(formatCountdown(3661 * 1000)).toBe('01:01:01');
    expect(formatCountdown(0)).toBe('00:00:00');
    expect(formatCountdown(-100)).toBe('00:00:00');
  });
});
