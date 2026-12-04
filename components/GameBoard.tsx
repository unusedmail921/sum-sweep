import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { ColorPalette, GAME_CONFIG } from '../theme';
import { Puzzle } from '../game';
import { GridCell } from './GridCell';
import { TargetBadge } from './TargetBadge';

interface GameBoardProps {
  puzzle: Puzzle;
  selectedMask: boolean[][];
  onToggleCell: (row: number, col: number) => void;
  rowResults: ('neutral' | 'correct' | 'incorrect')[];
  colResults: ('neutral' | 'correct' | 'incorrect')[];
  currentRowSums: number[];
  currentColSums: number[];
  revealedSolution?: boolean;
  disabled?: boolean;
  colors: ColorPalette;
  containerWidth: number;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  puzzle,
  selectedMask,
  onToggleCell,
  rowResults,
  colResults,
  currentRowSums,
  currentColSums,
  revealedSolution = false,
  disabled = false,
  colors,
  containerWidth,
}) => {
  const size = GAME_CONFIG.GRID_SIZE;
  // Total 6 columns: 5 grid cells + 1 target badge column
  // Account for padding and 5 gaps between 6 columns
  const gap = 8;
  const paddingHorizontal = 16;
  const availableWidth = containerWidth - paddingHorizontal * 2;
  const computedCellSize = Math.max(
    GAME_CONFIG.MIN_TOUCH_TARGET,
    Math.min(Math.floor((availableWidth - gap * size) / (size + 1)), 56),
  );

  return (
    <View style={[styles.boardContainer, { gap }]}>
      {/* 5 Rows of Grid Cells + Row Targets on the right */}
      {puzzle.grid.map((row, r) => (
        <View key={`row-${r}`} style={[styles.row, { gap }]}>
          {row.map((digit, c) => (
            <GridCell
              key={`cell-${r}-${c}`}
              digit={digit}
              isSelected={selectedMask[r] ? selectedMask[r][c] : false}
              isSolution={revealedSolution ? puzzle.solutionMask[r][c] : false}
              onPress={() => onToggleCell(r, c)}
              size={computedCellSize}
              disabled={disabled}
              colors={colors}
              row={r}
              col={c}
            />
          ))}

          {/* Row Target on the right */}
          <TargetBadge
            target={puzzle.targetRowSums[r]}
            currentSum={currentRowSums[r]}
            status={rowResults[r] || 'neutral'}
            size={computedCellSize}
            colors={colors}
            label={`Row ${r + 1}`}
          />
        </View>
      ))}

      {/* Bottom Row: 5 Column Targets + Corner Spacer */}
      <View style={[styles.row, { gap }]}>
        {puzzle.targetColSums.map((target, c) => (
          <TargetBadge
            key={`col-target-${c}`}
            target={target}
            currentSum={currentColSums[c]}
            status={colResults[c] || 'neutral'}
            size={computedCellSize}
            colors={colors}
            label={`Column ${c + 1}`}
          />
        ))}

        {/* Bottom-right corner spacer with Σ icon */}
        <View
          style={[
            styles.cornerSpacer,
            {
              width: Math.max(computedCellSize, GAME_CONFIG.MIN_TOUCH_TARGET),
              height: Math.max(computedCellSize, GAME_CONFIG.MIN_TOUCH_TARGET),
            },
          ]}
        >
          <View
            style={[
              styles.cornerInner,
              {
                width: computedCellSize,
                height: computedCellSize,
                backgroundColor: colors.surfaceSubtle,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.sigmaText, { color: colors.textMuted }]}>Σ</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cornerSpacer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cornerInner: {
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'solid',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sigmaText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
