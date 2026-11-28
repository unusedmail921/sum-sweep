import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { ColorPalette, GAME_CONFIG } from '../theme';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  colors: ColorPalette;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  colors,
}) => {
  let bg = colors.primary;
  let textColor = colors.primaryText;
  let borderColor = colors.primary;

  if (variant === 'secondary') {
    bg = colors.surfaceSubtle;
    textColor = colors.text;
    borderColor = colors.borderStrong;
  } else if (variant === 'danger') {
    bg = colors.incorrect;
    textColor = colors.incorrectText;
    borderColor = colors.incorrect;
  }

  if (disabled) {
    bg = colors.surfaceSubtle;
    textColor = colors.textMuted;
    borderColor = colors.border;
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={[
        styles.button,
        {
          backgroundColor: bg,
          borderColor,
          minHeight: GAME_CONFIG.MIN_TOUCH_TARGET,
        },
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
