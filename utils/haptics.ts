import * as Haptics from 'expo-haptics';

/**
 * Triggers light haptic feedback on cell selection.
 */
export async function triggerCellTapHaptic(enabled = true): Promise<void> {
  if (!enabled) return;
  try {
    await Haptics.selectionAsync();
  } catch {
    // Safe no-op on platforms without haptic engine
  }
}

/**
 * Triggers positive notification haptic on winning.
 */
export async function triggerSuccessHaptic(enabled = true): Promise<void> {
  if (!enabled) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // Safe no-op
  }
}

/**
 * Triggers warning haptic on incorrect check.
 */
export async function triggerWarningHaptic(enabled = true): Promise<void> {
  if (!enabled) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  } catch {
    // Safe no-op
  }
}

/**
 * Triggers error haptic on game loss (0 checks remaining).
 */
export async function triggerErrorHaptic(enabled = true): Promise<void> {
  if (!enabled) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch {
    // Safe no-op
  }
}
