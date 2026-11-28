import { GAME_CONFIG } from '../theme';
import { hashDateString, mulberry32 } from './prng';
import { Puzzle } from './types';

/**
 * Calculates puzzle number as days since epoch date (2026-12-01 = Day 1).
 */
export function getPuzzleNumber(
  dateString: string,
  epochDateString: string = GAME_CONFIG.EPOCH_DATE,
): number {
  const [y1, m1, d1] = dateString.split('-').map(Number);
  const [y0, m0, d0] = epochDateString.split('-').map(Number);
  const dateUtc = Date.UTC(y1, m1 - 1, d1);
  const epochUtc = Date.UTC(y0, m0 - 1, d0);
  const diffDays = Math.floor((dateUtc - epochUtc) / (24 * 60 * 60 * 1000));
  return diffDays + 1;
}

/**
 * Creates an empty N x N selection mask (all false).
 */
export function createEmptySelection(size: number = GAME_CONFIG.GRID_SIZE): boolean[][] {
  return Array.from({ length: size }, () => Array(size).fill(false));
}

/**
 * Generates a deterministic daily puzzle from the given date string.
 * Uses mulberry32 PRNG seeded from hashDateString.
 * Rejects and deterministically regenerates if any row/col target is 0 or selection is trivial.
 */
export function generatePuzzle(dateString: string): Puzzle {
  const seed = hashDateString(dateString);
  const rng = mulberry32(seed);
  const size = GAME_CONFIG.GRID_SIZE;
  const totalCells = size * size;
  const minMaskCells = Math.floor(totalCells * GAME_CONFIG.MIN_MASK_DENSITY);
  const maxMaskCells = Math.ceil(totalCells * GAME_CONFIG.MAX_MASK_DENSITY);
  const puzzleNumber = getPuzzleNumber(dateString);

  while (true) {
    // 1. Generate size x size grid with digits 1-9
    const grid: number[][] = [];
    for (let r = 0; r < size; r++) {
      const row: number[] = [];
      for (let c = 0; c < size; c++) {
        const digit =
          Math.floor(rng() * (GAME_CONFIG.MAX_DIGIT - GAME_CONFIG.MIN_DIGIT + 1)) +
          GAME_CONFIG.MIN_DIGIT;
        row.push(digit);
      }
      grid.push(row);
    }

    // 2. Select mask cell count between 40% and 60%
    const countRange = maxMaskCells - minMaskCells + 1;
    const targetCellCount = minMaskCells + Math.floor(rng() * countRange);

    // 3. Shuffle indices using Fisher-Yates with PRNG
    const indices = Array.from({ length: totalCells }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const temp = indices[i];
      indices[i] = indices[j];
      indices[j] = temp;
    }

    // 4. Create solution mask
    const solutionMask: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
    for (let i = 0; i < targetCellCount; i++) {
      const idx = indices[i];
      const r = Math.floor(idx / size);
      const c = idx % size;
      solutionMask[r][c] = true;
    }

    // 5. Compute row and column targets
    const targetRowSums = Array(size).fill(0);
    const targetColSums = Array(size).fill(0);
    let totalSelected = 0;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (solutionMask[r][c]) {
          targetRowSums[r] += grid[r][c];
          targetColSums[c] += grid[r][c];
          totalSelected++;
        }
      }
    }

    // 6. Validation: Reject if any row or column target is 0, or trivially all/no cells
    const hasZeroRow = targetRowSums.some((sum) => sum === 0);
    const hasZeroCol = targetColSums.some((sum) => sum === 0);
    const isTrivial = totalSelected === 0 || totalSelected === totalCells;

    if (!hasZeroRow && !hasZeroCol && !isTrivial) {
      return {
        id: dateString,
        puzzleNumber,
        grid,
        targetRowSums,
        targetColSums,
        solutionMask,
      };
    }
  }
}
