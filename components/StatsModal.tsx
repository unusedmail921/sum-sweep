import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { ColorPalette } from '../theme';
import { UserStats } from '../storage';
import { calculateWinRate } from '../storage/statsLogic';
import { getMsUntilLocalMidnight, formatCountdown } from '../utils/date';

interface StatsModalProps {
  visible: boolean;
  stats: UserStats;
  colors: ColorPalette;
  onClose: () => void;
  onShare?: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  visible,
  stats,
  colors,
  onClose,
  onShare,
}) => {
  const [countdown, setCountdown] = useState<string>(() =>
    formatCountdown(getMsUntilLocalMidnight()),
  );

  useEffect(() => {
    if (!visible) return;
    setCountdown(formatCountdown(getMsUntilLocalMidnight()));

    const interval = setInterval(() => {
      setCountdown(formatCountdown(getMsUntilLocalMidnight()));
    }, 1000);

    return () => clearInterval(interval);
  }, [visible]);

  const winRate = calculateWinRate(stats);
  const maxChecksCount = Math.max(
    1,
    ...Object.values(stats.checksDistribution),
  );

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
            <Text style={[styles.title, { color: colors.text }]}>STATISTICS</Text>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeButton, { backgroundColor: colors.surfaceSubtle }]}
              accessibilityRole="button"
              accessibilityLabel="Close statistics"
            >
              <Text style={[styles.closeIcon, { color: colors.text }]}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {/* 4 Summary Stats */}
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{stats.gamesPlayed}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Played</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{winRate}%</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Win Rate</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{stats.currentStreak}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Current Streak</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{stats.bestStreak}</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Max Streak</Text>
              </View>
            </View>

            {/* Guess / Check Distribution */}
            <Text style={[styles.sectionTitle, { color: colors.text }]}>CHECKS DISTRIBUTION</Text>
            <View style={styles.distributionContainer}>
              {([1, 2, 3, 4, 5, 6] as const).map((checkNum) => {
                const count = stats.checksDistribution[checkNum] || 0;
                const percentage = Math.max(7, Math.round((count / maxChecksCount) * 100));

                return (
                  <View key={checkNum} style={styles.distRow}>
                    <Text style={[styles.distNum, { color: colors.textSecondary }]}>{checkNum}</Text>
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          {
                            width: `${percentage}%`,
                            backgroundColor: count > 0 ? colors.primary : colors.surfaceSubtle,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.barText,
                            {
                              color: count > 0 ? colors.primaryText : colors.textMuted,
                            },
                          ]}
                        >
                          {count}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>

            {/* Countdown to Next Puzzle */}
            <View
              style={[
                styles.countdownCard,
                {
                  backgroundColor: colors.surfaceSubtle,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.countdownLabel, { color: colors.textSecondary }]}>
                NEXT PUZZLE IN
              </Text>
              <Text style={[styles.countdownValue, { color: colors.primary }]}>{countdown}</Text>
            </View>
          </ScrollView>

          {onShare && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onShare}
              style={[
                styles.shareButton,
                {
                  backgroundColor: colors.primary,
                  borderColor: colors.primary,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Share Statistics"
            >
              <Text style={[styles.shareText, { color: colors.primaryText }]}>Share</Text>
            </TouchableOpacity>
          )}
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
  scrollContent: {
    paddingBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  distributionContainer: {
    gap: 6,
    marginBottom: 20,
  },
  distRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  distNum: {
    fontSize: 13,
    fontWeight: '700',
    width: 14,
    textAlign: 'center',
  },
  barTrack: {
    flex: 1,
    height: 22,
    justifyContent: 'center',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
  },
  barText: {
    fontSize: 12,
    fontWeight: '700',
  },
  countdownCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
  },
  countdownLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  countdownValue: {
    fontSize: 26,
    fontWeight: '900',
    marginTop: 4,
  },
  shareButton: {
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  shareText: {
    fontSize: 16,
    fontWeight: '800',
  },
});
