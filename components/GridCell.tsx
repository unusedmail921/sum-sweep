import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, Animated } from 'react-native';
import { ColorPalette, GAME_CONFIG } from '../theme';

interface GridCellProps {
  digit: number;
  isSelected: boolean;
  onPress: () => void;
  size: number;
  disabled?: boolean;
  isSolution?: boolean;
  colors: ColorPalette;
  row: number;
  col: number;
}

export const GridCell: React.FC<GridCellProps> = ({
  digit,
  isSelected,
  onPress,
  size,
  disabled = false,
  isSolution = false,
  colors,
  row,
  col,
}) => {
  const animatedScale = useRef(new Animated.Value(1)).current;
  const selectProgress = useRef(new Animated.Value(isSelected ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(animatedScale, {
        toValue: isSelected ? 1.05 : 1,
        useNativeDriver: true,
        friction: 6,
        tension: 100,
      }),
      Animated.timing(selectProgress, {
        toValue: isSelected ? 1 : 0,
        duration: 150,
        useNativeDriver: false,
      }),
    ]).start(() => {
      if (isSelected) {
        Animated.spring(animatedScale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 7,
          tension: 80,
        }).start();
      }
    });
  }, [isSelected, animatedScale, selectProgress]);

  const handlePressIn = () => {
    if (!disabled) {
      Animated.timing(animatedScale, {
        toValue: 0.92,
        duration: 80,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    if (!disabled) {
      Animated.spring(animatedScale, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }).start();
    }
  };

  const touchSize = Math.max(size, GAME_CONFIG.MIN_TOUCH_TARGET);

  let backgroundColor = colors.unselectedCell;
  let textColor = colors.unselectedCellText;
  let borderColor = colors.borderStrong;

  if (isSolution) {
    backgroundColor = colors.solutionCell;
    textColor = colors.solutionCellText;
    borderColor = colors.solutionCell;
  } else if (isSelected) {
    backgroundColor = colors.selectedCell;
    textColor = colors.selectedCellText;
    borderColor = colors.selectedCell;
  }

  return (
    <Animated.View
      style={[
        styles.cellWrapper,
        {
          width: touchSize,
          height: touchSize,
          transform: [{ scale: animatedScale }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={`Row ${row + 1}, Column ${col + 1}, Value ${digit}, ${isSelected ? 'Selected' : 'Not selected'}`}
        accessibilityState={{ selected: isSelected, disabled }}
        style={[
          styles.cell,
          {
            width: size,
            height: size,
            backgroundColor,
            borderColor,
          },
        ]}
      >
        <Text style={[styles.digit, { color: textColor }]}>{digit}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cellWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cell: {
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  digit: {
    fontSize: 22,
    fontWeight: '700',
  },
});
