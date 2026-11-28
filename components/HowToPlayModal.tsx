import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { ColorPalette } from '../theme';

interface HowToPlayModalProps {
  visible: boolean;
  colors: ColorPalette;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({
  visible,
  colors,
  onClose,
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
          <View style={styles.headerRow}>
            <Text style={[styles.title, { color: colors.text }]}>HOW TO PLAY</Text>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeButton, { backgroundColor: colors.surfaceSubtle }]}
              accessibilityRole="button"
              accessibilityLabel="Close how to play tutorial"
            >
              <Text style={[styles.closeIcon, { color: colors.text }]}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <Text style={[styles.summary, { color: colors.textSecondary }]}>
              Sum Sweep is a daily logic puzzle. Find the hidden numbers that satisfy every row and column sum!
            </Text>

            {/* Rule 1 */}
            <View style={styles.ruleCard}>
              <View style={[styles.ruleNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.ruleNumberText}>1</Text>
              </View>
              <View style={styles.ruleBody}>
                <Text style={[styles.ruleHeading, { color: colors.text }]}>
                  Select Digits in the Grid
                </Text>
                <Text style={[styles.ruleDesc, { color: colors.textSecondary }]}>
                  Tap any cell in the 5x5 grid to select or deselect it. Numbers range from 1 to 9.
                </Text>
              </View>
            </View>

            {/* Rule 2 */}
            <View style={styles.ruleCard}>
              <View style={[styles.ruleNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.ruleNumberText}>2</Text>
              </View>
              <View style={styles.ruleBody}>
                <Text style={[styles.ruleHeading, { color: colors.text }]}>
                  Match Edge Target Sums
                </Text>
                <Text style={[styles.ruleDesc, { color: colors.textSecondary }]}>
                  The selected numbers in each row must add up to that row’s target (shown on the right). The same applies to each column (shown at the bottom).
                </Text>
              </View>
            </View>

            {/* Rule 3 */}
            <View style={styles.ruleCard}>
              <View style={[styles.ruleNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.ruleNumberText}>3</Text>
              </View>
              <View style={styles.ruleBody}>
                <Text style={[styles.ruleHeading, { color: colors.text }]}>
                  Press CHECK to Validate
                </Text>
                <Text style={[styles.ruleDesc, { color: colors.textSecondary }]}>
                  Targets turn green with a ✓ when their sum matches, or red with a ✗ if incorrect. You have 6 checks per puzzle.
                </Text>
              </View>
            </View>

            {/* Visual Mini Example */}
            <View style={[styles.exampleBox, { backgroundColor: colors.surfaceSubtle, borderColor: colors.border }]}>
              <Text style={[styles.exampleTitle, { color: colors.text }]}>EXAMPLE (Row Target: 10)</Text>
              <View style={styles.exampleRow}>
                <View style={[styles.miniCell, styles.miniSelected, { backgroundColor: colors.selectedCell }]}>
                  <Text style={styles.miniTextWhite}>4</Text>
                </View>
                <View style={[styles.miniCell, { backgroundColor: colors.unselectedCell, borderColor: colors.border }]}>
                  <Text style={[styles.miniTextDark, { color: colors.text }]}>8</Text>
                </View>
                <View style={[styles.miniCell, styles.miniSelected, { backgroundColor: colors.selectedCell }]}>
                  <Text style={styles.miniTextWhite}>6</Text>
                </View>
                <Text style={[styles.mathEqual, { color: colors.text }]}>=</Text>
                <View style={[styles.miniTarget, { backgroundColor: colors.correct }]}>
                  <Text style={styles.miniTargetText}>10 ✓</Text>
                </View>
              </View>
              <Text style={[styles.exampleCaption, { color: colors.textSecondary }]}>
                Selected 4 + 6 = 10 matches the row target!
              </Text>
            </View>

            {/* Daily note */}
            <View style={[styles.noteBox, { backgroundColor: colors.surfaceSubtle }]}>
              <Text style={[styles.noteText, { color: colors.textSecondary }]}>
                🗓️ Everyone gets the exact same daily puzzle. Locks at completion until local midnight.
              </Text>
            </View>
          </ScrollView>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onClose}
            style={[styles.playButton, { backgroundColor: colors.primary }]}
            accessibilityRole="button"
            accessibilityLabel="Play Sum Sweep"
          >
            <Text style={[styles.playButtonText, { color: colors.primaryText }]}>Got It, Let's Play!</Text>
          </TouchableOpacity>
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
    maxWidth: 400,
    maxHeight: '90%',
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
    marginBottom: 12,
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
  scrollContent: {
    paddingBottom: 16,
  },
  summary: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  ruleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  ruleNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  ruleNumberText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
  ruleBody: {
    flex: 1,
  },
  ruleHeading: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  ruleDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  exampleBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginVertical: 10,
    alignItems: 'center',
  },
  exampleTitle: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  miniCell: {
    width: 34,
    height: 34,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniSelected: {
    borderWidth: 0,
  },
  miniTextWhite: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  miniTextDark: {
    fontWeight: '700',
    fontSize: 16,
  },
  mathEqual: {
    fontSize: 16,
    fontWeight: '800',
  },
  miniTarget: {
    paddingHorizontal: 8,
    height: 34,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniTargetText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  exampleCaption: {
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  noteBox: {
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  noteText: {
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
  },
  playButton: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  playButtonText: {
    fontSize: 16,
    fontWeight: '800',
  },
});
