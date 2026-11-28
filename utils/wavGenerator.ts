const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/**
 * Pure TypeScript conversion of Uint8Array to base64 string.
 * Independent of Browser btoa or Node.js Buffer, works in any runtime.
 */
export function uint8ArrayToBase64(bytes: Uint8Array): string {
  let result = '';
  const len = bytes.length;
  for (let i = 0; i < len; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < len ? bytes[i + 1] : 0;
    const b2 = i + 2 < len ? bytes[i + 2] : 0;

    result += B64_CHARS[b0 >> 2];
    result += B64_CHARS[((b0 & 3) << 4) | (b1 >> 4)];
    result += i + 1 < len ? B64_CHARS[((b1 & 15) << 2) | (b2 >> 6)] : '=';
    result += i + 2 < len ? B64_CHARS[b2 & 63] : '=';
  }
  return result;
}

/**
 * Generates a valid base64-encoded PCM WAV data URI from an array of audio samples [-1.0, 1.0].
 * Works 100% offline with zero network calls and zero binary assets.
 */
export function createWavDataUri(samples: number[], sampleRate = 22050): string {
  const numSamples = samples.length;
  const byteRate = sampleRate * 2; // 16-bit mono = 2 bytes per sample
  const dataSize = numSamples * 2;
  const fileSize = 44 + dataSize;
  const buffer = new Uint8Array(fileSize);

  // Helper to write ASCII string to Uint8Array
  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      buffer[offset + i] = str.charCodeAt(i);
    }
  };

  // Helper to write uint16 little endian
  const writeUint16 = (offset: number, value: number) => {
    buffer[offset] = value & 0xff;
    buffer[offset + 1] = (value >> 8) & 0xff;
  };

  // Helper to write uint32 little endian
  const writeUint32 = (offset: number, value: number) => {
    buffer[offset] = value & 0xff;
    buffer[offset + 1] = (value >> 8) & 0xff;
    buffer[offset + 2] = (value >> 16) & 0xff;
    buffer[offset + 3] = (value >> 24) & 0xff;
  };

  // 1. RIFF Header
  writeString(0, 'RIFF');
  writeUint32(4, fileSize - 8);
  writeString(8, 'WAVE');

  // 2. fmt Sub-chunk
  writeString(12, 'fmt ');
  writeUint32(16, 16); // Subchunk1Size for PCM
  writeUint16(20, 1); // AudioFormat: 1 = PCM
  writeUint16(22, 1); // NumChannels: 1 = Mono
  writeUint32(24, sampleRate); // SampleRate
  writeUint32(28, byteRate); // ByteRate
  writeUint16(32, 2); // BlockAlign = NumChannels * BitsPerSample / 8
  writeUint16(34, 16); // BitsPerSample: 16

  // 3. data Sub-chunk
  writeString(36, 'data');
  writeUint32(40, dataSize);

  // 4. PCM Samples (16-bit signed integer little-endian)
  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    const int16 = s < 0 ? s * 0x8000 : s * 0x7fff;
    writeUint16(offset, Math.floor(int16));
    offset += 2;
  }

  const base64 = uint8ArrayToBase64(buffer);
  return `data:audio/wav;base64,${base64}`;
}

/**
 * Synthesizes a pure sine wave tone with envelope.
 */
export function generateTone(
  freq: number,
  durationSec: number,
  sampleRate = 22050,
  fadeFraction = 0.15,
): number[] {
  const totalSamples = Math.floor(durationSec * sampleRate);
  const samples: number[] = new Array(totalSamples);
  const attackSamples = Math.floor(totalSamples * fadeFraction);
  const decaySamples = Math.floor(totalSamples * fadeFraction);

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    let envelope = 1;

    // Linear attack
    if (i < attackSamples) {
      envelope = i / attackSamples;
    }
    // Linear decay
    else if (i > totalSamples - decaySamples) {
      envelope = (totalSamples - i) / decaySamples;
    }

    samples[i] = Math.sin(2 * Math.PI * freq * t) * envelope * 0.45;
  }

  return samples;
}

/**
 * Pre-synthesizes sounds for the game.
 */
export function getSoundUris(): Record<'tap' | 'check' | 'win' | 'lose', string> {
  const sampleRate = 22050;

  // Tap: short 950Hz click (25ms)
  const tapSamples = generateTone(950, 0.025, sampleRate, 0.1);

  // Check: gentle 580Hz chime (70ms)
  const checkSamples = generateTone(580, 0.07, sampleRate, 0.15);

  // Win: celebratory C5 - E5 - G5 arpeggio
  const chord1 = generateTone(523.25, 0.1, sampleRate, 0.1);
  const chord2 = generateTone(659.25, 0.1, sampleRate, 0.1);
  const chord3 = generateTone(783.99, 0.25, sampleRate, 0.15);
  const winSamples = [...chord1, ...chord2, ...chord3];

  // Lose: descending tone (Eb4 -> C4)
  const loseTone1 = generateTone(311.13, 0.12, sampleRate, 0.1);
  const loseTone2 = generateTone(261.63, 0.2, sampleRate, 0.2);
  const loseSamples = [...loseTone1, ...loseTone2];

  return {
    tap: createWavDataUri(tapSamples, sampleRate),
    check: createWavDataUri(checkSamples, sampleRate),
    win: createWavDataUri(winSamples, sampleRate),
    lose: createWavDataUri(loseSamples, sampleRate),
  };
}
