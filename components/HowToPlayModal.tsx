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
              Tap numbers on the 5×5 grid so that the selected numbers in every row and column add up to the target at the edge.
            </Text>

            {/* Step 1 */}
            <View style={styles.ruleCard}>
              <View style={[styles.ruleNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.ruleNumberText}>1</Text>
              </View>
              <View style={styles.ruleBody}>
                <Text style={[styles.ruleHeading, { color: colors.text }]}>
                  Tap Cells to Select or Deselect
                </Text>
                <Text style={[styles.ruleDesc, { color: colors.textSecondary }]}>
                  Selected cells turn <Text style={{ fontWeight: '700', color: colors.primary }}>blue</Text> and count toward <Text style={{ fontWeight: '700', color: colors.text }}>both</Text> their row and column totals. Tap again to unselect.
                </Text>
              </View>
            </View>

            {/* Step 2 */}
            <View style={styles.ruleCard}>
              <View style={[styles.ruleNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.ruleNumberText}>2</Text>
              </View>
              <View style={styles.ruleBody}>
                <Text style={[styles.ruleHeading, { color: colors.text }]}>
                  Read the Edge Target Boxes
                </Text>
                <Text style={[styles.ruleDesc, { color: colors.textSecondary }]}>
                  The <Text style={{ fontWeight: '700', color: colors.text }}>top number</Text> is the goal sum. The <Text style={{ fontWeight: '700', color: colors.text }}>small bottom number</Text> shows your live total so far.
                </Text>
              </View>
            </View>

            {/* Step 3 */}
            <View style={styles.ruleCard}>
              <View style={[styles.ruleNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.ruleNumberText}>3</Text>
              </View>
              <View style={styles.ruleBody}>
                <Text style={[styles.ruleHeading, { color: colors.text }]}>
                  Press CHECK (6 Tries)
                </Text>
                <Text style={[styles.ruleDesc, { color: colors.textSecondary }]}>
                  Matched edges turn <Text style={{ fontWeight: '700', color: colors.correct }}>Green ✓</Text> and mismatched ones turn <Text style={{ fontWeight: '700', color: colors.incorrect }}>Red ✗</Text>. Match all rows & columns before running out of 6 checks!
                </Text>
              </View>
            </View>

            {/* Visual 2x2 Grid Example */}
            <View style={[styles.exampleBox, { backgroundColor: colors.surfaceSubtle, borderColor: colors.border }]}>
              <Text style={[styles.exampleTitle, { color: colors.text }]}>MINI EXAMPLE</Text>

              <View style={styles.miniGrid}>
                {/* Row 1: 4 (sel) + 6 (sel) = 10 */}
                <View style={styles.miniGridRow}>
                  <View style={[styles.miniCell, styles.miniSelected, { backgroundColor: colors.selectedCell }]}>
                    <Text style={styles.miniTextWhite}>4</Text>
                  </View>
                  <View style={[styles.miniCell, styles.miniSelected, { backgroundColor: colors.selectedCell }]}>
                    <Text style={styles.miniTextWhite}>6</Text>
                  </View>
                  <View style={[styles.miniTargetBadge, { backgroundColor: colors.correct }]}>
                    <Text style={styles.miniTargetTop}>10✓</Text>
                    <Text style={styles.miniTargetSub}>10</Text>
                  </View>
                </View>

                {/* Row 2: 5 (unsel) + 2 (sel) = 2 */}
                <View style={styles.miniGridRow}>
                  <View style={[styles.miniCell, { backgroundColor: colors.unselectedCell, borderColor: colors.borderStrong }]}>
                    <Text style={[styles.miniTextDark, { color: colors.text }]}>5</Text>
                  </View>
                  <View style={[styles.miniCell, styles.miniSelected, { backgroundColor: colors.selectedCell }]}>
                    <Text style={styles.miniTextWhite}>2</Text>
                  </View>
                  <View style={[styles.miniTargetBadge, { backgroundColor: colors.correct }]}>
                    <Text style={styles.miniTargetTop}>2✓</Text>
                    <Text style={styles.miniTargetSub}>2</Text>
                  </View>
                </View>

                {/* Bottom Col Targets: Col 1 = 4, Col 2 = 6+2=8 */}
                <View style={styles.miniGridRow}>
                  <View style={[styles.miniTargetBadge, { backgroundColor: colors.correct }]}>
                    <Text style={styles.miniTargetTop}>4✓</Text>
                    <Text style={styles.miniTargetSub}>4</Text>
                  </View>
                  <View style={[styles.miniTargetBadge, { backgroundColor: colors.correct }]}>
                    <Text style={styles.miniTargetTop}>8✓</Text>
                    <Text style={styles.miniTargetSub}>8</Text>
                  </View>
                  <View style={[styles.miniCorner, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.miniCornerText, { color: colors.textMuted }]}>Σ</Text>
                  </View>
                </View>
              </View>

              <Text style={[styles.exampleCaption, { color: colors.textSecondary }]}>
                Row 1: <Text style={{ fontWeight: '700', color: colors.text }}>4 + 6 = 10</Text>  •  Row 2: <Text style={{ fontWeight: '700', color: colors.text }}>2 = 2</Text>{'\n'}
                Col 1: <Text style={{ fontWeight: '700', color: colors.text }}>4 = 4</Text>  •  Col 2: <Text style={{ fontWeight: '700', color: colors.text }}>6 + 2 = 8</Text>
              </Text>
            </View>

            {/* Quick Legend */}
            <View style={styles.legendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.selectedCell }]} />
                <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>Selected</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.correct }]} />
                <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>Match ✓</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.incorrect }]} />
                <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>Wrong ✗</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.solutionCell }]} />
                <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>Solution</Text>
              </View>
            </View>

            {/* Daily note */}
            <View style={[styles.noteBox, { backgroundColor: colors.surfaceSubtle }]}>
              <Text style={[styles.noteText, { color: colors.textSecondary }]}>
                🗓️ One new daily puzzle every day at midnight — everyone gets the exact same board!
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
    marginBottom: 10,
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
    paddingBottom: 12,
  },
  summary: {
    fontSize: 13.5,
    lineHeight: 19,
    marginBottom: 14,
  },
  ruleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 13,
  },
  ruleNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  ruleNumberText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },
  ruleBody: {
    flex: 1,
  },
  ruleHeading: {
    fontSize: 14.5,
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
    padding: 12,
    marginVertical: 8,
    alignItems: 'center',
  },
  exampleTitle: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  miniGrid: {
    gap: 6,
    alignItems: 'center',
  },
  miniGridRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  miniCell: {
    width: 38,
    height: 38,
    borderRadius: 9,
    borderWidth: 1.5,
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
  miniTargetBadge: {
    width: 38,
    height: 38,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniTargetTop: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 11.5,
    lineHeight: 13,
  },
  miniTargetSub: {
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
    fontSize: 9.5,
    lineHeight: 11,
  },
  miniCorner: {
    width: 38,
    height: 38,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniCornerText: {
    fontSize: 13,
    fontWeight: '700',
  },
  exampleCaption: {
    fontSize: 11.5,
    lineHeight: 17,
    marginTop: 10,
    textAlign: 'center',
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendLabel: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  noteBox: {
    borderRadius: 12,
    padding: 10,
    marginTop: 4,
  },
  noteText: {
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
  },
  playButton: {
    marginTop: 10,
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
