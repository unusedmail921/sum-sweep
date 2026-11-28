import { GAME_CONFIG } from '../theme';

describe('Stage 1 Setup Verification', () => {
  it('loads configuration constants without magic numbers', () => {
    expect(GAME_CONFIG.GRID_SIZE).toBe(5);
    expect(GAME_CONFIG.MAX_CHECKS).toBe(6);
    expect(GAME_CONFIG.EPOCH_DATE).toBe('2026-12-01');
    expect(GAME_CONFIG.MIN_DIGIT).toBe(1);
    expect(GAME_CONFIG.MAX_DIGIT).toBe(9);
  });
});
