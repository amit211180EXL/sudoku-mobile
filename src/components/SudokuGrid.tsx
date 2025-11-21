import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import type { SudokuGrid as GridType } from '../lib/sudoku/utils';

interface SudokuGridProps {
  grid: GridType;
  originalGrid?: GridType;
}

const { width } = Dimensions.get('window');
const GRID_SIZE = Math.min(width - 40, 400);
const CELL_SIZE = GRID_SIZE / 9;

export function SudokuGrid({ grid, originalGrid }: SudokuGridProps) {
  const renderCell = (value: number, rowIndex: number, colIndex: number) => {
    const isOriginal = originalGrid && originalGrid[rowIndex][colIndex] !== 0;
    const isRightBorder = (colIndex + 1) % 3 === 0 && colIndex !== 8;
    const isBottomBorder = (rowIndex + 1) % 3 === 0 && rowIndex !== 8;

    return (
      <View
        key={`${rowIndex}-${colIndex}`}
        style={[
          styles.cell,
          isRightBorder && styles.rightBorder,
          isBottomBorder && styles.bottomBorder,
          isOriginal && styles.originalCell,
        ]}
      >
        <Text
          style={[
            styles.cellText,
            isOriginal && styles.originalText,
            value === 0 && styles.emptyText,
          ]}
        >
          {value === 0 ? '' : value}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {grid.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((cell, colIndex) => renderCell(cell, rowIndex, colIndex))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    width: GRID_SIZE,
    height: GRID_SIZE,
    borderWidth: 3,
    borderColor: '#1e293b',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderWidth: 0.5,
    borderColor: '#cbd5e1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  rightBorder: {
    borderRightWidth: 2,
    borderRightColor: '#475569',
  },
  bottomBorder: {
    borderBottomWidth: 2,
    borderBottomColor: '#475569',
  },
  originalCell: {
    backgroundColor: '#f1f5f9',
  },
  cellText: {
    fontSize: CELL_SIZE * 0.5,
    fontWeight: '600',
    color: '#3b82f6',
  },
  originalText: {
    color: '#1e293b',
    fontWeight: '800',
  },
  emptyText: {
    color: 'transparent',
  },
});
