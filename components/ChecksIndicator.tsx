import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ColorPalette } from '../theme';

interface ChecksIndicatorProps {
  checksLeft: number;
  maxChecks: number;
  colors: ColorPalette;
}

export const ChecksIndicator: React.FC<ChecksIndicatorProps> = ({
  checksLeft,
  maxChecks,
  colors,
}) => {
  const pips = Array.from({ length: maxChecks }, (_, i) => i < checksLeft);

  return (
    <View
      style={styles.container}
      accessibilityRole="text"
      accessibilityLabel={`Checks remaining: ${checksLeft} of ${maxChecks}`}
    >
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        CHECKS LEFT: <Text style={[styles.boldCount, { color: colors.text }]}>{checksLeft}</Text>/{maxChecks}
      </Text>
      <View style={styles.pipsRow}>
        {pips.map((isActive, index) => (
          <View
            key={index}
            style={[
              styles.pip,
              {
                backgroundColor: isActive ? colors.primary : colors.border,
                borderColor: isActive ? colors.primary : colors.borderStrong,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  boldCount: {
    fontWeight: '800',
  },
  pipsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  pip: {
    width: 22,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
  },
});
