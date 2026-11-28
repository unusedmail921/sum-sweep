import {
  hashDateString,
  mulberry32,
  generatePuzzle,
  getPuzzleNumber,
  checkSelection,
  calculateSums,
  createEmptySelection,
} from '../game';
import { GAME_CONFIG } from '../theme';

describe('Stage 2: Game Logic and Deterministic Puzzle Generation', () => {
  describe('PRNG and Hashing', () => {
    it('produces deterministic hashes for the same date string', () => {
      const hash1 = hashDateString('2026-11-28');
      const hash2 = hashDateString('2026-11-28');
      expect(hash1).toBe(hash2);
      expect(typeof hash1).toBe('number');
      expect(hash1).toBeGreaterThan(0);
    });

    it('produces different hashes for different date strings', () => {
      const hashA = hashDateString('2026-11-28');
      const hashB = hashDateString('2026-11-29');
      expect(hashA).not.toBe(hashB);
    });

    it('mulberry32 PRNG outputs values in [0, 1) deterministically', () => {
      const rng1 = mulberry32(12345);
      const seq1 = [rng1(), rng1(), rng1(), rng1()];

      const rng2 = mulberry32(12345);
      const seq2 = [rng2(), rng2(), rng2(), rng2()];

      expect(seq1).toEqual(seq2);
      seq1.forEach((val) => {
        expect(val).toBeGreaterThanOrEqual(0);
        expect(val).toBeLessThan(1);
      });
    });
  });

  describe('Puzzle Number Calculation', () => {
    it('returns Day 1 for epoch date 2026-12-01', () => {
      expect(getPuzzleNumber('2026-12-01')).toBe(1);
    });

    it('returns Day 2 for 2026-12-02', () => {
      expect(getPuzzleNumber('2026-12-02')).toBe(2);
    });

    it('returns Day 32 for 2027-01-01', () => {
      expect(getPuzzleNumber('2027-01-01')).toBe(32);
    });

    it('calculates negative or zero days before epoch correctly', () => {
      expect(getPuzzleNumber('2026-11-30')).toBe(0);
      expect(getPuzzleNumber('2026-11-29')).toBe(-1);
    });
  });

  describe('generatePuzzle', () => {
    it('is completely deterministic for the same date', () => {
      const p1 = generatePuzzle('2026-12-01');
      const p2 = generatePuzzle('2026-12-01');

      expect(p1.id).toBe(p2.id);
      expect(p1.puzzleNumber).toBe(p2.puzzleNumber);
      expect(p1.grid).toEqual(p2.grid);
      expect(p1.targetRowSums).toEqual(p2.targetRowSums);
      expect(p1.targetColSums).toEqual(p2.targetColSums);
      expect(p1.solutionMask).toEqual(p2.solutionMask);
    });

    it('produces different puzzles for different dates', () => {
      const p1 = generatePuzzle('2026-12-01');
      const p2 = generatePuzzle('2026-12-02');

      expect(p1.grid).not.toEqual(p2.grid);
      expect(p1.id).not.toBe(p2.id);
    });

    it('contains 5x5 grid with digits strictly between 1 and 9', () => {
      const puzzle = generatePuzzle('2026-12-15');
      expect(puzzle.grid.length).toBe(GAME_CONFIG.GRID_SIZE);

      for (let r = 0; r < GAME_CONFIG.GRID_SIZE; r++) {
        expect(puzzle.grid[r].length).toBe(GAME_CONFIG.GRID_SIZE);
        for (let c = 0; c < GAME_CONFIG.GRID_SIZE; c++) {
          const val = puzzle.grid[r][c];
          expect(Number.isInteger(val)).toBe(true);
          expect(val).toBeGreaterThanOrEqual(GAME_CONFIG.MIN_DIGIT);
          expect(val).toBeLessThanOrEqual(GAME_CONFIG.MAX_DIGIT);
        }
      }
    });

    it('contains no zero targets in any row or column across multiple dates', () => {
      // Test over 50 consecutive calendar dates
      for (let day = 1; day <= 50; day++) {
        const dateStr = `2026-12-${day.toString().padStart(2, '0')}`;
        const puzzle = generatePuzzle(dateStr);

        expect(puzzle.targetRowSums.length).toBe(GAME_CONFIG.GRID_SIZE);
        expect(puzzle.targetColSums.length).toBe(GAME_CONFIG.GRID_SIZE);

        puzzle.targetRowSums.forEach((target) => {
          expect(target).toBeGreaterThan(0);
        });
        puzzle.targetColSums.forEach((target) => {
          expect(target).toBeGreaterThan(0);
        });
      }
    });

    it('adheres to mask density constraint of roughly 40-60% selected cells', () => {
      const totalCells = GAME_CONFIG.GRID_SIZE * GAME_CONFIG.GRID_SIZE;
      for (let d = 1; d <= 20; d++) {
        const dateStr = `2027-01-${d.toString().padStart(2, '0')}`;
        const puzzle = generatePuzzle(dateStr);

        let selectedCount = 0;
        for (let r = 0; r < GAME_CONFIG.GRID_SIZE; r++) {
          for (let c = 0; c < GAME_CONFIG.GRID_SIZE; c++) {
            if (puzzle.solutionMask[r][c]) {
              selectedCount++;
            }
          }
        }

        const minExpected = Math.floor(totalCells * GAME_CONFIG.MIN_MASK_DENSITY); // 10
        const maxExpected = Math.ceil(totalCells * GAME_CONFIG.MAX_MASK_DENSITY); // 15

        expect(selectedCount).toBeGreaterThanOrEqual(minExpected);
        expect(selectedCount).toBeLessThanOrEqual(maxExpected);
        expect(selectedCount).toBeGreaterThan(0);
        expect(selectedCount).toBeLessThan(totalCells);
      }
    });
  });

  describe('checkSelection and Checker Logic', () => {
    it('accepts the generated solution mask as solved', () => {
      const puzzle = generatePuzzle('2026-12-05');
      const result = checkSelection(
        puzzle.grid,
        puzzle.targetRowSums,
        puzzle.targetColSums,
        puzzle.solutionMask,
      );

      expect(result.isSolved).toBe(true);
      expect(result.rowStatus.every(Boolean)).toBe(true);
      expect(result.colStatus.every(Boolean)).toBe(true);
      expect(result.currentRowSums).toEqual(puzzle.targetRowSums);
      expect(result.currentColSums).toEqual(puzzle.targetColSums);
    });

    it('rejects an empty selection as unsolved', () => {
      const puzzle = generatePuzzle('2026-12-05');
      const emptyMask = createEmptySelection(GAME_CONFIG.GRID_SIZE);
      const result = checkSelection(
        puzzle.grid,
        puzzle.targetRowSums,
        puzzle.targetColSums,
        emptyMask,
      );

      expect(result.isSolved).toBe(false);
      expect(result.currentRowSums.every((s) => s === 0)).toBe(true);
      expect(result.currentColSums.every((s) => s === 0)).toBe(true);
      // Since all targets are > 0, all statuses must be false
      expect(result.rowStatus.every((s) => s === false)).toBe(true);
      expect(result.colStatus.every((s) => s === false)).toBe(true);
    });

    it('reports per-row and per-column correctness independently', () => {
      const puzzle = generatePuzzle('2026-12-05');
      // Create a mask where only row 0 matches the solution
      const partialMask = createEmptySelection(GAME_CONFIG.GRID_SIZE);
      for (let c = 0; c < GAME_CONFIG.GRID_SIZE; c++) {
        partialMask[0][c] = puzzle.solutionMask[0][c];
      }

      const result = checkSelection(
        puzzle.grid,
        puzzle.targetRowSums,
        puzzle.targetColSums,
        partialMask,
      );

      expect(result.rowStatus[0]).toBe(true);
      expect(result.currentRowSums[0]).toBe(puzzle.targetRowSums[0]);
      expect(result.isSolved).toBe(false);
    });

    it('accepts ANY valid selection that sums to targets, not only the hidden solution mask', () => {
      // Construct a known mini 2x2 grid
      const customGrid = [
        [3, 3],
        [3, 3],
      ];
      // Target: Row 0 = 3, Row 1 = 3, Col 0 = 3, Col 1 = 3
      const targetRows = [3, 3];
      const targetCols = [3, 3];

      // Option A: Diagonal (0,0) and (1,1)
      const diagonalA = [
        [true, false],
        [false, true],
      ];
      const resA = checkSelection(customGrid, targetRows, targetCols, diagonalA);
      expect(resA.isSolved).toBe(true);

      // Option B: Anti-diagonal (0,1) and (1,0)
      const diagonalB = [
        [false, true],
        [true, false],
      ];
      const resB = checkSelection(customGrid, targetRows, targetCols, diagonalB);
      expect(resB.isSolved).toBe(true);
    });

    it('calculateSums computes correct running sums', () => {
      const grid = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
      ];
      const mask = [
        [true, false, true], // 1 + 3 = 4
        [false, true, false], // 5
        [true, true, false], // 7 + 8 = 15
      ];
      // Cols: col 0 = 1 + 7 = 8, col 1 = 5 + 8 = 13, col 2 = 3
      const { rowSums, colSums } = calculateSums(grid, mask);
      expect(rowSums).toEqual([4, 5, 15]);
      expect(colSums).toEqual([8, 13, 3]);
    });
  });
});
