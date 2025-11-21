import type { SudokuGrid, Difficulty } from '../lib/sudoku/utils';

export type RootStackParamList = {
  Home: undefined;
  Game: {
    puzzle: SudokuGrid;
    difficulty: Difficulty;
  };
};

