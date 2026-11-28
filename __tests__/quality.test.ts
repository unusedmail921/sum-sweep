import { createEmptySelection } from '../game';
import { isConsecutiveDay } from '../storage/statsLogic';
import { generateDetailedShareText } from '../utils/shareFormatter';
import { getLocalDateString, getMsUntilLocalMidnight } from '../utils/date';
import { generateTone } from '../utils/wavGenerator';
import { GAME_CONFIG } from '../theme';

describe('Stage 8 Quality and Boundary Edge Cases', () => {
  it('createEmptySelection uses GAME_CONFIG.GRID_SIZE as default parameter', () => {
    const defaultSelection = createEmptySelection();
    expect(defaultSelection.length).toBe(GAME_CONFIG.GRID_SIZE);
    expect(defaultSelection[0].length).toBe(GAME_CONFIG.GRID_SIZE);
  });

  it('isConsecutiveDay handles empty strings safely', () => {
    expect(isConsecutiveDay('', '2026-11-28')).toBe(false);
    expect(isConsecutiveDay('2026-11-28', '')).toBe(false);
  });

  it('generateDetailedShareText handles empty snapshots', () => {
    const text = generateDetailedShareText(10, 0, 6, [], false);
    expect(text).toBe('Sum Sweep #10 X/6');
  });

  it('date helpers work with default Date arguments', () => {
    const today = getLocalDateString();
    expect(typeof today).toBe('string');
    expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    const msUntilMidnight = getMsUntilLocalMidnight();
    expect(msUntilMidnight).toBeGreaterThan(0);
    expect(msUntilMidnight).toBeLessThanOrEqual(24 * 60 * 60 * 1000);
  });

  it('generateTone clamps sample boundaries correctly', () => {
    const tone = generateTone(1000, 0.01, 22050, 0.05);
    expect(tone.length).toBeGreaterThan(0);
    tone.forEach((sample) => {
      expect(sample).toBeGreaterThanOrEqual(-1);
      expect(sample).toBeLessThanOrEqual(1);
    });
  });
});
