import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { ColorPalette } from '../theme';

interface ResultModalProps {
  visible: boolean;
  isWin: boolean;
  puzzleNumber: number;
  checksUsed: number;
  maxChecks: number;
  colors: ColorPalette;
  onClose: () => void;
  onShare?: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  visible,
  isWin,
  puzzleNumber,
  checksUsed,
  maxChecks,
  colors,
  onClose,
  onShare,
}) => {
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
          <View
            style={[
              styles.iconWrapper,
              {
                backgroundColor: isWin ? colors.correct : colors.incorrect,
              },
            ]}
          >
            <Text style={styles.icon}>{isWin ? '🏆' : '🧩'}</Text>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            {isWin ? 'Puzzle Solved!' : 'Out of Checks'}
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Sum Sweep #{Math.max(1, puzzleNumber)}
          </Text>

          <View
            style={[
              styles.statBox,
              {
                backgroundColor: colors.surfaceSubtle,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.statNumber, { color: isWin ? colors.correct : colors.text }]}>
              {checksUsed} / {maxChecks}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Checks Used
            </Text>
          </View>

          <Text style={[styles.message, { color: colors.textSecondary }]}>
            {isWin
              ? 'Outstanding logic! You balanced all row and column sums.'
              : 'The hidden solution is now highlighted in purple on the board.'}
          </Text>

          <View style={styles.buttonGroup}>
            {onShare && (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={onShare}
                style={[
                  styles.button,
                  {
                    backgroundColor: colors.primary,
                    borderColor: colors.primary,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Share Result"
              >
                <Text style={[styles.buttonText, { color: colors.primaryText }]}>
                  Share Result
                </Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onClose}
              style={[
                styles.button,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderColor: colors.borderStrong,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="View Board"
            >
              <Text style={[styles.buttonText, { color: colors.text }]}>
                View Board
              </Text>
            </TouchableOpacity>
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
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  icon: {
    fontSize: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
  },
  statBox: {
    width: '100%',
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
    textTransform: 'uppercase',
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonGroup: {
    width: '100%',
    gap: 10,
  },
  button: {
    width: '100%',
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
