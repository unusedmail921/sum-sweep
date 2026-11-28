import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { ColorPalette, ThemeMode } from '../theme';
import { UserSettings } from '../storage';

interface SettingsModalProps {
  visible: boolean;
  settings: UserSettings;
  colors: ColorPalette;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onOpenHowToPlay: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  settings,
  colors,
  onUpdateSettings,
  onOpenHowToPlay,
  onClose,
}) => {
  const themeModes: ThemeMode[] = ['system', 'light', 'dark'];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.borderStrong,
            },
          ]}
        >
          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: colors.text }]}>SETTINGS</Text>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeButton, { backgroundColor: colors.surfaceSubtle }]}
              accessibilityRole="button"
              accessibilityLabel="Close settings"
            >
              <Text style={[styles.closeIcon, { color: colors.text }]}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Sound Setting */}
          <View style={[styles.settingRow, { borderColor: colors.border }]}>
            <View>
              <Text style={[styles.settingLabel, { color: colors.text }]}>Sound Effects</Text>
              <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                Audio cues for tap, check, win, and lose
              </Text>
            </View>
            <Switch
              value={settings.soundEnabled}
              onValueChange={(val) => onUpdateSettings({ soundEnabled: val })}
              thumbColor={settings.soundEnabled ? colors.primary : colors.surfaceSubtle}
              trackColor={{ false: colors.border, true: colors.selectedCell }}
            />
          </View>

          {/* Haptics Setting */}
          <View style={[styles.settingRow, { borderColor: colors.border }]}>
            <View>
              <Text style={[styles.settingLabel, { color: colors.text }]}>Haptic Feedback</Text>
              <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                Vibration on touch and validation
              </Text>
            </View>
            <Switch
              value={settings.hapticsEnabled}
              onValueChange={(val) => onUpdateSettings({ hapticsEnabled: val })}
              thumbColor={settings.hapticsEnabled ? colors.primary : colors.surfaceSubtle}
              trackColor={{ false: colors.border, true: colors.selectedCell }}
            />
          </View>

          {/* Theme Selector */}
          <View style={[styles.themeSection, { borderColor: colors.border }]}>
            <Text style={[styles.settingLabel, { color: colors.text, marginBottom: 8 }]}>
              Theme
            </Text>
            <View style={styles.themeButtonGroup}>
              {themeModes.map((mode) => {
                const isActive = settings.themeMode === mode;
                return (
                  <TouchableOpacity
                    key={mode}
                    activeOpacity={0.8}
                    onPress={() => onUpdateSettings({ themeMode: mode })}
                    style={[
                      styles.themeButton,
                      {
                        backgroundColor: isActive ? colors.primary : colors.surfaceSubtle,
                        borderColor: isActive ? colors.primary : colors.border,
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`${mode} theme`}
                    accessibilityState={{ selected: isActive }}
                  >
                    <Text
                      style={[
                        styles.themeButtonText,
                        {
                          color: isActive ? colors.primaryText : colors.text,
                          fontWeight: isActive ? '800' : '600',
                        },
                      ]}
                    >
                      {mode.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Re-read How to play button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onOpenHowToPlay}
            style={[styles.howToPlayButton, { backgroundColor: colors.surfaceSubtle, borderColor: colors.border }]}
            accessibilityRole="button"
            accessibilityLabel="How to play guide"
          >
            <Text style={[styles.howToPlayText, { color: colors.text }]}>
              📖 How to Play Guide
            </Text>
          </TouchableOpacity>

          {/* About / Version */}
          <View style={styles.aboutBox}>
            <Text style={[styles.appName, { color: colors.text }]}>Sum Sweep</Text>
            <Text style={[styles.appVersion, { color: colors.textSecondary }]}>
              Version 1.0.0 • Fully Offline Daily Puzzle
            </Text>
            <Text style={[styles.appNote, { color: colors.textMuted }]}>
              No accounts • No ads • Airplane mode ready
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 14,
    fontWeight: '700',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
  settingSub: {
    fontSize: 12,
    marginTop: 2,
    maxWidth: 220,
  },
  themeSection: {
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  themeButtonGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  themeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeButtonText: {
    fontSize: 13,
  },
  howToPlayButton: {
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  howToPlayText: {
    fontSize: 14,
    fontWeight: '700',
  },
  aboutBox: {
    alignItems: 'center',
    marginTop: 18,
    gap: 2,
  },
  appName: {
    fontSize: 14,
    fontWeight: '800',
  },
  appVersion: {
    fontSize: 12,
    fontWeight: '500',
  },
  appNote: {
    fontSize: 11,
    marginTop: 2,
  },
});
