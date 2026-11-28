import {
  createWavDataUri,
  generateTone,
  getSoundUris,
  uint8ArrayToBase64,
} from '../utils/wavGenerator';

describe('Offline WAV Synthesizer', () => {
  it('converts Uint8Array to Base64 accurately', () => {
    const text = 'RIFF....WAVEfmt ';
    const bytes = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++) {
      bytes[i] = text.charCodeAt(i);
    }
    const b64 = uint8ArrayToBase64(bytes);
    expect(typeof b64).toBe('string');
    expect(b64.length).toBeGreaterThan(0);
  });

  it('generates valid WAV Data URI with RIFF and WAVE headers', () => {
    const tone = generateTone(440, 0.05, 22050);
    const dataUri = createWavDataUri(tone, 22050);

    expect(dataUri.startsWith('data:audio/wav;base64,')).toBe(true);
    const base64Part = dataUri.split(',')[1];
    expect(base64Part.length).toBeGreaterThan(50);

    // In Node test environment, verify binary bytes
    const nodeBuffer = (globalThis as unknown as { Buffer: { from: (s: string, enc: string) => { toString: (enc: string, start: number, end: number) => string } } }).Buffer;
    if (nodeBuffer) {
      const decoded = nodeBuffer.from(base64Part, 'base64');
      expect(decoded.toString('ascii', 0, 4)).toBe('RIFF');
      expect(decoded.toString('ascii', 8, 12)).toBe('WAVE');
      expect(decoded.toString('ascii', 12, 16)).toBe('fmt ');
      expect(decoded.toString('ascii', 36, 40)).toBe('data');
    }
  });

  it('generates all 4 game sound URIs correctly', () => {
    const uris = getSoundUris();
    expect(uris.tap).toBeDefined();
    expect(uris.check).toBeDefined();
    expect(uris.win).toBeDefined();
    expect(uris.lose).toBeDefined();

    expect(uris.tap.startsWith('data:audio/wav;base64,')).toBe(true);
    expect(uris.check.startsWith('data:audio/wav;base64,')).toBe(true);
    expect(uris.win.startsWith('data:audio/wav;base64,')).toBe(true);
    expect(uris.lose.startsWith('data:audio/wav;base64,')).toBe(true);
  });
});
