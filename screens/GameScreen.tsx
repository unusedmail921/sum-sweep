import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  useWindowDimensions,
  useColorScheme,
  ScrollView,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Platform,
  StatusBar as RNStatusBar,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { lightColors, darkColors, GAME_CONFIG } from '../theme';
import {
  generatePuzzle,
  createEmptySelection,
  calculateSums,
  checkSelection,
  Puzzle,
} from '../game';
import { getLocalDateString, getMsUntilLocalMidnight, formatCountdown } from '../utils/date';
import {
  triggerCellTapHaptic,
  triggerSuccessHaptic,
  triggerWarningHaptic,
  triggerErrorHaptic,
} from '../utils/haptics';
import { playSound, unloadSounds } from '../utils/audio';
import { generateShareText, shareGameResult } from '../utils/share';
import {
  Header,
  ChecksIndicator,
  GameBoard,
  ActionButton,
  Celebration,
  ResultModal,
  StatsModal,
  HowToPlayModal,
  SettingsModal,
} from '../components';
import {
  loadGameState,
  saveGameState,
  loadUserStats,
  updateAndSaveStats,
  loadUserSettings,
  saveUserSettings,
  UserStats,
  UserSettings,
  PersistedGameState,
  CheckSnapshot,
  TargetStatus,
} from '../storage';
import { getInitialStats } from '../storage/statsLogic';

interface GameScreenProps {
  initialDateString?: string;
}

export const GameScreen: React.FC<GameScreenProps> = ({ initialDateString }) => {
  const { width: windowWidth } = useWindowDimensions();
  const systemColorScheme = useColorScheme();

  const [currentDateString, setCurrentDateString] = useState<string>(() =>
    initialDateString || getLocalDateString(),
  );

  const puzzle: Puzzle = useMemo(
    () => generatePuzzle(currentDateString),
    [currentDateString],
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedMask, setSelectedMask] = useState<boolean[][]>(() =>
    createEmptySelection(GAME_CONFIG.GRID_SIZE),
  );
  const [checksLeft, setChecksLeft] = useState<number>(GAME_CONFIG.MAX_CHECKS);
  const [rowResults, setRowResults] = useState<TargetStatus[]>(() =>
    Array(GAME_CONFIG.GRID_SIZE).fill('neutral'),
  );
  const [colResults, setColResults] = useState<TargetStatus[]>(() =>
    Array(GAME_CONFIG.GRID_SIZE).fill('neutral'),
  );
  const [checkSnapshots, setCheckSnapshots] = useState<CheckSnapshot[]>([]);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isWin, setIsWin] = useState<boolean>(false);
  const [revealedSolution, setRevealedSolution] = useState<boolean>(false);

  // Modals state
  const [showResultModal, setShowResultModal] = useState<boolean>(false);
  const [showStatsModal, setShowStatsModal] = useState<boolean>(false);
  const [showHowToPlayModal, setShowHowToPlayModal] = useState<boolean>(false);
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);

  // Persistent storage state
  const [stats, setStats] = useState<UserStats>(getInitialStats);
  const [settings, setSettings] = useState<UserSettings>({
    hapticsEnabled: true,
    soundEnabled: true,
    themeMode: 'system',
    hasSeenTutorial: false,
  });

  const [midnightCountdown, setMidnightCountdown] = useState<string>(() =>
    formatCountdown(getMsUntilLocalMidnight()),
  );

  // Dynamic Theme resolution
  const isDark =
    settings.themeMode === 'dark' ||
    (settings.themeMode === 'system' && systemColorScheme === 'dark');
  const colors = isDark ? darkColors : lightColors;

  // Unload audio on unmount
  useEffect(() => {
    return () => {
      unloadSounds();
    };
  }, []);

  // Load persisted game state, stats, and settings
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      setIsLoading(true);
      try {
        const [savedState, loadedStats, loadedSettings] = await Promise.all([
          loadGameState(currentDateString),
          loadUserStats(),
          loadUserSettings(),
        ]);

        if (isMounted) {
          setStats(loadedStats);
          setSettings(loadedSettings);

          // Show tutorial on first launch
          if (!loadedSettings.hasSeenTutorial) {
            setShowHowToPlayModal(true);
            const updated = { ...loadedSettings, hasSeenTutorial: true };
            setSettings(updated);
            await saveUserSettings(updated);
          }

          if (savedState) {
            setSelectedMask(savedState.selectedMask);
            setChecksLeft(savedState.checksLeft);
            setRowResults(savedState.rowResults);
            setColResults(savedState.colResults);
            setCheckSnapshots(savedState.checkSnapshots || []);
            setIsGameOver(savedState.isGameOver);
            setIsWin(savedState.isWin);
            setRevealedSolution(savedState.revealedSolution);

            if (savedState.isGameOver) {
              setShowResultModal(true);
            }
          } else {
            setSelectedMask(createEmptySelection(GAME_CONFIG.GRID_SIZE));
            setChecksLeft(GAME_CONFIG.MAX_CHECKS);
            setRowResults(Array(GAME_CONFIG.GRID_SIZE).fill('neutral'));
            setColResults(Array(GAME_CONFIG.GRID_SIZE).fill('neutral'));
            setCheckSnapshots([]);
            setIsGameOver(false);
            setIsWin(false);
            setRevealedSolution(false);
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadData();
    return () => {
      isMounted = false;
    };
  }, [currentDateString]);

  // Midnight rollover monitor
  useEffect(() => {
    const timer = setInterval(() => {
      const msLeft = getMsUntilLocalMidnight();
      setMidnightCountdown(formatCountdown(msLeft));

      const actualToday = getLocalDateString();
      if (!initialDateString && actualToday !== currentDateString) {
        setCurrentDateString(actualToday);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentDateString, initialDateString]);

  const persistState = useCallback(
    async (partial: Partial<PersistedGameState>) => {
      const stateToSave: PersistedGameState = {
        dateString: currentDateString,
        puzzleNumber: puzzle.puzzleNumber,
        selectedMask,
        checksLeft,
        rowResults,
        colResults,
        isGameOver,
        isWin,
        revealedSolution,
        checkSnapshots,
        ...partial,
      };
      await saveGameState(stateToSave);
    },
    [
      currentDateString,
      puzzle.puzzleNumber,
      selectedMask,
      checksLeft,
      rowResults,
      colResults,
      isGameOver,
      isWin,
      revealedSolution,
      checkSnapshots,
    ],
  );

  const handleUpdateSettings = async (partial: Partial<UserSettings>) => {
    const nextSettings = { ...settings, ...partial };
    setSettings(nextSettings);
    await saveUserSettings(nextSettings);
  };

  const { rowSums: currentRowSums, colSums: currentColSums } = useMemo(
    () => calculateSums(puzzle.grid, selectedMask),
    [puzzle.grid, selectedMask],
  );

  const handleToggleCell = (r: number, c: number) => {
    if (isGameOver || checksLeft <= 0) return;

    playSound('tap', settings.soundEnabled);
    triggerCellTapHaptic(settings.hapticsEnabled);

    const nextMask = selectedMask.map((row) => [...row]);
    nextMask[r][c] = !nextMask[r][c];
    setSelectedMask(nextMask);

    // Invalidate row and column status to neutral since selection has changed
    const nextRowResults = [...rowResults];
    const nextColResults = [...colResults];
    nextRowResults[r] = 'neutral';
    nextColResults[c] = 'neutral';
    setRowResults(nextRowResults);
    setColResults(nextColResults);

    persistState({
      selectedMask: nextMask,
      rowResults: nextRowResults,
      colResults: nextColResults,
    });
  };

  const handleCheck = async () => {
    if (isGameOver || checksLeft <= 0) return;

    const result = checkSelection(
      puzzle.grid,
      puzzle.targetRowSums,
      puzzle.targetColSums,
      selectedMask,
    );

    const newRowStatus: TargetStatus[] = result.rowStatus.map((ok) => (ok ? 'correct' : 'incorrect'));
    const newColStatus: TargetStatus[] = result.colStatus.map((ok) => (ok ? 'correct' : 'incorrect'));

    const newSnapshot: CheckSnapshot = {
      rowStatus: [...result.rowStatus],
      colStatus: [...result.colStatus],
    };
    const updatedSnapshots = [...checkSnapshots, newSnapshot];
    const remainingChecks = checksLeft - 1;
    const checksUsed = GAME_CONFIG.MAX_CHECKS - remainingChecks;

    setRowResults(newRowStatus);
    setColResults(newColStatus);
    setChecksLeft(remainingChecks);
    setCheckSnapshots(updatedSnapshots);

    if (result.isSolved) {
      setIsWin(true);
      setIsGameOver(true);
      playSound('win', settings.soundEnabled);
      triggerSuccessHaptic(settings.hapticsEnabled);

      const updatedStats = await updateAndSaveStats(currentDateString, true, checksUsed);
      setStats(updatedStats);

      await persistState({
        rowResults: newRowStatus,
        colResults: newColStatus,
        checksLeft: remainingChecks,
        checkSnapshots: updatedSnapshots,
        isWin: true,
        isGameOver: true,
        completedAt: Date.now(),
      });

      setShowResultModal(true);
    } else if (remainingChecks <= 0) {
      setIsWin(false);
      setIsGameOver(true);
      setRevealedSolution(true);
      playSound('lose', settings.soundEnabled);
      triggerErrorHaptic(settings.hapticsEnabled);

      const updatedStats = await updateAndSaveStats(currentDateString, false, GAME_CONFIG.MAX_CHECKS);
      setStats(updatedStats);

      await persistState({
        rowResults: newRowStatus,
        colResults: newColStatus,
        checksLeft: remainingChecks,
        checkSnapshots: updatedSnapshots,
        isWin: false,
        isGameOver: true,
        revealedSolution: true,
        completedAt: Date.now(),
      });

      setShowResultModal(true);
    } else {
      playSound('check', settings.soundEnabled);
      triggerWarningHaptic(settings.hapticsEnabled);
      await persistState({
        rowResults: newRowStatus,
        colResults: newColStatus,
        checksLeft: remainingChecks,
        checkSnapshots: updatedSnapshots,
      });
    }
  };

  const handleClear = () => {
    if (isGameOver) return;
    playSound('tap', settings.soundEnabled);
    triggerCellTapHaptic(settings.hapticsEnabled);
    const empty = createEmptySelection(GAME_CONFIG.GRID_SIZE);
    const neutralRows: TargetStatus[] = Array(GAME_CONFIG.GRID_SIZE).fill('neutral');
    const neutralCols: TargetStatus[] = Array(GAME_CONFIG.GRID_SIZE).fill('neutral');
    setSelectedMask(empty);
    setRowResults(neutralRows);
    setColResults(neutralCols);
    persistState({
      selectedMask: empty,
      rowResults: neutralRows,
      colResults: neutralCols,
    });
  };

  const handleShare = async () => {
    const text = generateShareText(
      puzzle.puzzleNumber,
      checksUsed,
      GAME_CONFIG.MAX_CHECKS,
      checkSnapshots,
      isWin,
    );
    await shareGameResult(text);
  };

  const checksUsed = GAME_CONFIG.MAX_CHECKS - checksLeft;

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, styles.loadingCenter, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <Header
          puzzleNumber={puzzle.puzzleNumber}
          dateString={puzzle.id}
          colors={colors}
          onOpenHelp={() => setShowHowToPlayModal(true)}
          onOpenStats={() => setShowStatsModal(true)}
          onOpenSettings={() => setShowSettingsModal(true)}
        />

        <ChecksIndicator
          checksLeft={checksLeft}
          maxChecks={GAME_CONFIG.MAX_CHECKS}
          colors={colors}
        />

        {isGameOver && (
          <View style={styles.bannerWrapper}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowResultModal(true)}
              style={[
                styles.resultPill,
                {
                  backgroundColor: isWin ? colors.correct : colors.incorrect,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="View Game Results"
            >
              <Text style={styles.resultPillText}>
                {isWin ? '🏆 Solved! View Summary' : '🧩 Revealing Solution • View Results'}
              </Text>
            </TouchableOpacity>

            <Text style={[styles.countdownBanner, { color: colors.textSecondary }]}>
              Next puzzle in <Text style={[styles.countdownValue, { color: colors.primary }]}>{midnightCountdown}</Text>
            </Text>
          </View>
        )}

        <View style={styles.boardWrapper}>
          <GameBoard
            puzzle={puzzle}
            selectedMask={selectedMask}
            onToggleCell={handleToggleCell}
            rowResults={rowResults}
            colResults={colResults}
            currentRowSums={currentRowSums}
            currentColSums={currentColSums}
            revealedSolution={revealedSolution}
            disabled={isGameOver}
            colors={colors}
            containerWidth={windowWidth}
          />
        </View>

        <View style={styles.actionsContainer}>
          <ActionButton
            label="Clear"
            onPress={handleClear}
            variant="secondary"
            disabled={isGameOver}
            colors={colors}
          />
          <ActionButton
            label="Check"
            onPress={handleCheck}
            variant="primary"
            disabled={isGameOver || checksLeft <= 0}
            colors={colors}
          />
        </View>
      </ScrollView>

      {/* Celebration bursts on win */}
      {isGameOver && isWin && <Celebration />}

      {/* Result Modal */}
      <ResultModal
        visible={showResultModal}
        isWin={isWin}
        puzzleNumber={puzzle.puzzleNumber}
        checksUsed={checksUsed}
        maxChecks={GAME_CONFIG.MAX_CHECKS}
        colors={colors}
        onClose={() => setShowResultModal(false)}
        onShare={handleShare}
      />

      {/* Full Statistics Modal */}
      <StatsModal
        visible={showStatsModal}
        stats={stats}
        colors={colors}
        onClose={() => setShowStatsModal(false)}
        onShare={handleShare}
      />

      {/* How To Play Tutorial Modal */}
      <HowToPlayModal
        visible={showHowToPlayModal}
        colors={colors}
        onClose={() => setShowHowToPlayModal(false)}
      />

      {/* Settings Modal */}
      <SettingsModal
        visible={showSettingsModal}
        settings={settings}
        colors={colors}
        onUpdateSettings={handleUpdateSettings}
        onOpenHowToPlay={() => {
          setShowSettingsModal(false);
          setShowHowToPlayModal(true);
        }}
        onClose={() => setShowSettingsModal(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 24) + 8 : 0,
    paddingBottom: Platform.OS === 'android' ? 16 : 0,
  },
  loadingCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: Platform.OS === 'android' ? 16 : 24,
  },
  bannerWrapper: {
    alignItems: 'center',
    marginBottom: 8,
    gap: 4,
  },
  resultPill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  resultPillText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  countdownBanner: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  countdownValue: {
    fontWeight: '800',
  },
  boardWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    marginTop: 16,
  },
});
