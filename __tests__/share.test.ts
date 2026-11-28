import { generateShareText, generateDetailedShareText } from '../utils/shareFormatter';
import { CheckSnapshot } from '../storage/types';

describe('Share Text Generation', () => {
  const mockSnapshots: CheckSnapshot[] = [
    {
      rowStatus: [true, true, false, true, false],
      colStatus: [false, true, true, false, false],
    },
    {
      rowStatus: [true, true, true, false, true],
      colStatus: [true, true, true, false, true],
    },
    {
      rowStatus: [true, true, true, true, true],
      colStatus: [true, true, true, true, true],
    },
  ];

  it('generates exact format required for winning games', () => {
    const text = generateShareText(12, 3, 6, mockSnapshots, true);
    const lines = text.split('\n');

    expect(lines[0]).toBe('Sum Sweep #12 3/6');
    expect(lines[1]).toBe('🟩🟩🟥🟩🟥');
    expect(lines[2]).toBe('🟩🟩🟩🟥🟩');
    expect(lines[3]).toBe('🟩🟩🟩🟩🟩');
    expect(lines.length).toBe(4);
  });

  it('generates exact format for lost games with X/6', () => {
    const text = generateShareText(15, 6, 6, mockSnapshots, false);
    const lines = text.split('\n');

    expect(lines[0]).toBe('Sum Sweep #15 X/6');
    expect(lines[1]).toBe('🟩🟩🟥🟩🟥');
    expect(lines[2]).toBe('🟩🟩🟩🟥🟩');
    expect(lines[3]).toBe('🟩🟩🟩🟩🟩');
  });

  it('handles empty snapshots gracefully', () => {
    const text = generateShareText(1, 0, 6, [], false);
    expect(text).toBe('Sum Sweep #1 X/6');
  });

  it('generates detailed share text with row and column results separated by pipe', () => {
    const detailed = generateDetailedShareText(12, 3, 6, [mockSnapshots[0]], true);
    expect(detailed).toBe('Sum Sweep #12 3/6\n🟩🟩🟥🟩🟥 | 🟥🟩🟩🟥🟥');
  });
});
