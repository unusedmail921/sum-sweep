import { CheckResult } from './types';

/**
 * Calculates running row and column sums for a given selection mask.
 */
export function calculateSums(
  grid: number[][],
  selectedMask: boolean[][],
): {
  rowSums: number[];
  colSums: number[];
} {
  const size = grid.length;
  const rowSums = Array(size).fill(0);
  const colSums = Array(size).fill(0);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (selectedMask[r] && selectedMask[r][c]) {
        rowSums[r] += grid[r][c];
        colSums[c] += grid[r][c];
      }
    }
  }

  return { rowSums, colSums };
}

/**
 * Checks whether the player's selected cells match row and column targets.
 * Any selection matching all targets is considered solved.
 */
export function checkSelection(
  grid: number[][],
  targetRowSums: number[],
  targetColSums: number[],
  selectedMask: boolean[][],
): CheckResult {
  const size = grid.length;
  const { rowSums: currentRowSums, colSums: currentColSums } = calculateSums(grid, selectedMask);

  const rowStatus: boolean[] = [];
  for (let r = 0; r < size; r++) {
    rowStatus.push(currentRowSums[r] === targetRowSums[r]);
  }

  const colStatus: boolean[] = [];
  for (let c = 0; c < size; c++) {
    colStatus.push(currentColSums[c] === targetColSums[c]);
  }

  const isSolved = rowStatus.every(Boolean) && colStatus.every(Boolean);

  return {
    rowStatus,
    colStatus,
    currentRowSums,
    currentColSums,
    isSolved,
  };
}
