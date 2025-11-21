import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SudokuGrid } from '../components/SudokuGrid';
import { PrimaryButton } from '../components/PrimaryButton';
import { solveSudoku } from '../lib/sudoku/solver';
import { deepCopyGrid } from '../lib/sudoku/utils';
import type { RootStackParamList } from '../types/navigation';

type GameScreenProps = NativeStackScreenProps<RootStackParamList, 'Game'>;

export function GameScreen({ route, navigation }: GameScreenProps) {
  const { puzzle, difficulty } = route.params;
  const [currentGrid, setCurrentGrid] = useState(puzzle);
  const [showingSolution, setShowingSolution] = useState(false);
  const [solution, setSolution] = useState<number[][] | null>(null);
  const [isSolving, setIsSolving] = useState(false);

  const handleShowSolution = async () => {
    if (showingSolution) {
      // Hide solution, show puzzle
      setShowingSolution(false);
      setCurrentGrid(puzzle);
      return;
    }

    // Show solution
    if (solution) {
      setShowingSolution(true);
      setCurrentGrid(solution);
      return;
    }

    // Calculate solution
    setIsSolving(true);
    setTimeout(() => {
      const solved = solveSudoku(deepCopyGrid(puzzle));
      setIsSolving(false);

      if (solved) {
        setSolution(solved);
        setCurrentGrid(solved);
        setShowingSolution(true);
      } else {
        Alert.alert(
          'No Solution',
          'This puzzle cannot be solved. Please generate a new one.',
          [{ text: 'OK' }]
        );
      }
    }, 100);
  };

  const handleNewPuzzle = () => {
    Alert.alert(
      'New Puzzle',
      'Are you sure you want to start a new puzzle?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const filledCells = currentGrid.flat().filter(n => n !== 0).length;
  const progress = Math.round((filledCells / 81) * 100);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Sudoku Puzzle</Text>
          <View style={styles.backButton} />
        </View>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Difficulty</Text>
            <Text style={[styles.statValue, styles.difficultyText]}>
              {difficulty.toUpperCase()}
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Progress</Text>
            <Text style={styles.statValue}>{progress}%</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Filled</Text>
            <Text style={styles.statValue}>{filledCells}/81</Text>
          </View>
        </View>

        {/* Sudoku Grid */}
        <View style={styles.gridContainer}>
          <SudokuGrid grid={currentGrid} originalGrid={puzzle} />
        </View>

        {/* Status Badge */}
        {showingSolution && (
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>✓ Showing Solution</Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actions}>
          <PrimaryButton
            title={showingSolution ? 'Hide Solution' : 'Show Solution'}
            onPress={handleShowSolution}
            disabled={isSolving}
            loading={isSolving}
            variant="success"
            style={styles.actionButton}
          />
          <PrimaryButton
            title="New Puzzle"
            onPress={handleNewPuzzle}
            disabled={isSolving}
            variant="secondary"
            style={styles.actionButton}
          />
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            {showingSolution
              ? '💡 Solution is displayed. Tap "Hide Solution" to return to the puzzle.'
              : '🎯 Study the puzzle and tap "Show Solution" when you need help.'}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    width: 80,
  },
  backButtonText: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1e293b',
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1e293b',
  },
  difficultyText: {
    color: '#3b82f6',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 8,
  },
  gridContainer: {
    marginBottom: 24,
    alignItems: 'center',
  },
  statusBadge: {
    backgroundColor: '#10b981',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    alignSelf: 'center',
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  actions: {
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    width: '100%',
  },
  infoCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  infoText: {
    fontSize: 14,
    color: '#1e40af',
    textAlign: 'center',
    lineHeight: 20,
  },
});

