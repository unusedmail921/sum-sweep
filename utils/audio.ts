import { createAudioPlayer, AudioPlayer } from 'expo-audio';
import { getSoundUris } from './wavGenerator';

export type SoundEffectType = 'tap' | 'check' | 'win' | 'lose';

let soundUris: Record<SoundEffectType, string> | null = null;
const playerCache: Partial<Record<SoundEffectType, AudioPlayer>> = {};

/**
 * Safe audio player using expo-audio and offline synthesized data URIs.
 * Never performs network requests; fails gracefully if audio hardware is unavailable.
 */
export async function playSound(
  type: SoundEffectType,
  enabled = true,
): Promise<void> {
  if (!enabled) return;

  try {
    if (!soundUris) {
      soundUris = getSoundUris();
    }

    const uri = soundUris[type];
    if (!uri) return;

    let player = playerCache[type];
    if (!player) {
      try {
        player = createAudioPlayer({ uri });
        if (player) {
          playerCache[type] = player;
        }
      } catch {
        return;
      }
    }

    if (player && typeof player.seekTo === 'function') {
      await player.seekTo(0);
      player.play();
    }
  } catch {
    // Graceful no-op on platforms without audio support
  }
}

/**
 * Releases cached audio players on unmount.
 */
export async function unloadSounds(): Promise<void> {
  for (const player of Object.values(playerCache)) {
    try {
      player?.release();
    } catch {
      // Ignore
    }
  }
}
