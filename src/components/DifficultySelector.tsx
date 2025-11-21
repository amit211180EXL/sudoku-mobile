import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Difficulty } from '../lib/sudoku/utils';

interface DifficultySelectorProps {
  selected: Difficulty;
  onSelect: (difficulty: Difficulty) => void;
  disabled?: boolean;
}

const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

const DIFFICULTY_COLORS = {
  easy: {
    bg: '#10b981',
    bgLight: '#d1fae5',
    text: '#065f46',
  },
  medium: {
    bg: '#f59e0b',
    bgLight: '#fef3c7',
    text: '#92400e',
  },
  hard: {
    bg: '#ef4444',
    bgLight: '#fee2e2',
    text: '#991b1b',
  },
};

export function DifficultySelector({
  selected,
  onSelect,
  disabled = false,
}: DifficultySelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Difficulty</Text>
      <View style={styles.buttonGroup}>
        {difficulties.map((difficulty) => {
          const isSelected = selected === difficulty;
          const colors = DIFFICULTY_COLORS[difficulty];

          return (
            <TouchableOpacity
              key={difficulty}
              style={[
                styles.button,
                isSelected && styles.buttonSelected,
                { backgroundColor: isSelected ? colors.bg : colors.bgLight },
                disabled && styles.buttonDisabled,
              ]}
              onPress={() => onSelect(difficulty)}
              disabled={disabled}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.buttonText,
                  isSelected && styles.buttonTextSelected,
                  { color: isSelected ? '#ffffff' : colors.text },
                ]}
              >
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 24,
  },
  label: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonSelected: {
    elevation: 4,
    shadowOpacity: 0.2,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  buttonTextSelected: {
    color: '#ffffff',
  },
});
