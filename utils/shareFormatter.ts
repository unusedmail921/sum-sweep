import { CheckSnapshot } from '../storage/types';

/**
 * Pure function to format spoiler-free share text.
 * Example output:
 * Sum Sweep #12 3/6
 * 🟩🟩🟥🟩🟥
 * 🟩🟩🟩🟥🟩
 * 🟩🟩🟩🟩🟩
 */
export function generateShareText(
  puzzleNumber: number,
  checksUsed: number,
  maxChecks: number,
  snapshots: CheckSnapshot[],
  isWin: boolean,
): string {
  const displayNum = Math.max(1, puzzleNumber);
  const score = isWin ? `${checksUsed}/${maxChecks}` : `X/${maxChecks}`;
  const header = `Sum Sweep #${displayNum} ${score}`;

  if (!snapshots || snapshots.length === 0) {
    return header;
  }

  const lines = snapshots.map((snapshot) => {
    return snapshot.rowStatus.map((ok) => (ok ? '🟩' : '🟥')).join('');
  });

  return [header, ...lines].join('\n');
}

/**
 * Pure function for full grid emoji share text (rows + columns).
 */
export function generateDetailedShareText(
  puzzleNumber: number,
  checksUsed: number,
  maxChecks: number,
  snapshots: CheckSnapshot[],
  isWin: boolean,
): string {
  const displayNum = Math.max(1, puzzleNumber);
  const score = isWin ? `${checksUsed}/${maxChecks}` : `X/${maxChecks}`;
  const header = `Sum Sweep #${displayNum} ${score}`;

  if (!snapshots || snapshots.length === 0) {
    return header;
  }

  const lines = snapshots.map((snapshot) => {
    const rowPart = snapshot.rowStatus.map((ok) => (ok ? '🟩' : '🟥')).join('');
    const colPart = snapshot.colStatus.map((ok) => (ok ? '🟩' : '🟥')).join('');
    return `${rowPart} | ${colPart}`;
  });

  return [header, ...lines].join('\n');
}
