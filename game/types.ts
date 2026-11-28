export interface Puzzle {
  id: string; // date string YYYY-MM-DD
  puzzleNumber: number;
  grid: number[][]; // 5x5 grid of numbers 1-9
  targetRowSums: number[]; // length 5
  targetColSums: number[]; // length 5
  solutionMask: boolean[][]; // 5x5 boolean grid
}

export interface CheckResult {
  rowStatus: boolean[]; // length 5: true if sum matches target
  colStatus: boolean[]; // length 5: true if sum matches target
  currentRowSums: number[]; // length 5: current sum of selected cells
  currentColSums: number[]; // length 5: current sum of selected cells
  isSolved: boolean; // true if all rows and columns match
}
