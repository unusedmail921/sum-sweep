import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ColorPalette, GAME_CONFIG } from '../theme';

interface TargetBadgeProps {
  target: number;
  currentSum: number;
  status: 'neutral' | 'correct' | 'incorrect';
  size: number;
  colors: ColorPalette;
  label: string;
}

export const TargetBadge: React.FC<TargetBadgeProps> = ({
  target,
  currentSum,
  status,
  size,
  colors,
  label,
}) => {
  const touchSize = Math.max(size, GAME_CONFIG.MIN_TOUCH_TARGET);

  let bg = colors.surfaceSubtle;
  let borderColor = colors.border;
  let textColor = colors.text;
  let statusIcon: string | null = null;

  if (status === 'correct') {
    bg = colors.correct;
    borderColor = colors.correct;
    textColor = colors.correctText;
    statusIcon = '✓';
  } else if (status === 'incorrect') {
    bg = colors.incorrect;
    borderColor = colors.incorrect;
    textColor = colors.incorrectText;
    statusIcon = '✗';
  }

  const isMatchedLive = currentSum === target;

  return (
    <View
      style={[
        styles.wrapper,
        {
          width: touchSize,
          height: touchSize,
        },
      ]}
      accessibilityRole="text"
      accessibilityLabel={`${label}: target ${target}, current sum ${currentSum}, status ${status}`}
    >
      <View
        style={[
          styles.badge,
          {
            width: size,
            height: size,
            backgroundColor: bg,
            borderColor,
          },
        ]}
      >
        <View style={styles.topRow}>
          <Text style={[styles.targetText, { color: textColor }]}>{target}</Text>
          {statusIcon && (
            <Text style={[styles.statusIcon, { color: textColor }]}>{statusIcon}</Text>
          )}
        </View>
        <Text
          style={[
            styles.sumText,
            {
              color: status === 'neutral' ? (isMatchedLive ? colors.primary : colors.textMuted) : textColor,
              fontWeight: isMatchedLive ? '700' : '500',
            },
          ]}
        >
          {currentSum}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
    paddingVertical: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  targetText: {
    fontSize: 16,
    fontWeight: '800',
  },
  statusIcon: {
    fontSize: 12,
    fontWeight: '900',
    marginLeft: 2,
  },
  sumText: {
    fontSize: 11,
    marginTop: 1,
  },
});
