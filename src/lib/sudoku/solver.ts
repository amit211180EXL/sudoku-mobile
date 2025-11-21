/**
 * Sudoku Solver using Backtracking Algorithm
 */

import { deepCopyGrid, findEmptyCell, isValid, type SudokuGrid } from './utils';

/**
 * Solves a Sudoku puzzle using backtracking
 * @param grid - The Sudoku grid to solve (9x9 array)
 * @returns The solved grid, or null if no solution exists
 */
export function solveSudoku(grid: SudokuGrid): SudokuGrid | null {
  const workingGrid = deepCopyGrid(grid);
  
  if (solveHelper(workingGrid)) {
    return workingGrid;
  }
  
  return null;
}

/**
 * Recursive helper function for backtracking
 */
function solveHelper(grid: SudokuGrid): boolean {
  const emptyCell = findEmptyCell(grid);
  
  // If no empty cell, puzzle is solved
  if (!emptyCell) {
    return true;
  }
  
  const [row, col] = emptyCell;
  
  // Try numbers 1-9
  for (let num = 1; num <= 9; num++) {
    if (isValid(grid, row, col, num)) {
      grid[row][col] = num;
      
      // Recursively try to solve
      if (solveHelper(grid)) {
        return true;
      }
      
      // Backtrack if this number doesn't lead to a solution
      grid[row][col] = 0;
    }
  }
  
  return false;
}

/**
 * Validates if a Sudoku grid is solvable
 */
export function isSolvable(grid: SudokuGrid): boolean {
  return solveSudoku(grid) !== null;
}
