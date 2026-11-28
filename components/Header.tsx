import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { ColorPalette } from '../theme';

interface HeaderProps {
  puzzleNumber: number;
  dateString: string;
  colors: ColorPalette;
  onOpenHelp?: () => void;
  onOpenStats?: () => void;
  onOpenSettings?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  puzzleNumber,
  dateString,
  colors,
  onOpenHelp,
  onOpenStats,
  onOpenSettings,
}) => {
  const displayPuzzleNumber = Math.max(1, puzzleNumber);

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={[styles.title, { color: colors.text }]}>Sum Sweep</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Puzzle #{displayPuzzleNumber} • {dateString}
        </Text>
      </View>
      <View style={styles.actions}>
        {onOpenHelp && (
          <TouchableOpacity
            onPress={onOpenHelp}
            style={[styles.iconButton, { backgroundColor: colors.surfaceSubtle, borderColor: colors.border }]}
            accessibilityRole="button"
            accessibilityLabel="How to Play"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={[styles.iconText, { color: colors.text }]}>?</Text>
          </TouchableOpacity>
        )}
        {onOpenStats && (
          <TouchableOpacity
            onPress={onOpenStats}
            style={[styles.iconButton, { backgroundColor: colors.surfaceSubtle, borderColor: colors.border }]}
            accessibilityRole="button"
            accessibilityLabel="Statistics"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={[styles.iconText, { color: colors.text }]}>📊</Text>
          </TouchableOpacity>
        )}
        {onOpenSettings && (
          <TouchableOpacity
            onPress={onOpenSettings}
            style={[styles.iconButton, { backgroundColor: colors.surfaceSubtle, borderColor: colors.border }]}
            accessibilityRole="button"
            accessibilityLabel="Settings"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={[styles.iconText, { color: colors.text }]}>⚙️</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  left: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
