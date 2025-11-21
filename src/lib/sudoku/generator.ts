/**
 * Sudoku Generator
 * Generates valid Sudoku puzzles with unique solutions
 */

import {
  createEmptyGrid,
  deepCopyGrid,
  findEmptyCell,
  isValid,
  shuffleArray,
  getCellsToRemove,
  countSolutions,
  type SudokuGrid,
  type Difficulty
} from './utils';

/**
 * Fills the grid with a valid solved Sudoku
 */
function fillGrid(grid: SudokuGrid): boolean {
  const emptyCell = findEmptyCell(grid);
  
  if (!emptyCell) {
    return true; // Grid is completely filled
  }
  
  const [row, col] = emptyCell;
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  
  for (const num of numbers) {
    if (isValid(grid, row, col, num)) {
      grid[row][col] = num;
      
      if (fillGrid(grid)) {
        return true;
      }
      
      grid[row][col] = 0; // Backtrack
    }
  }
  
  return false;
}

/**
 * Generates a Sudoku puzzle with specified difficulty
 * @param level - Difficulty level ('easy', 'medium', or 'hard')
 * @returns A valid Sudoku puzzle grid
 */
export function generateSudoku(level: Difficulty): SudokuGrid {
  // Step 1: Create a fully solved Sudoku grid
  const solvedGrid = createEmptyGrid();
  fillGrid(solvedGrid);
  
  // Step 2: Create puzzle by removing cells
  const puzzle = deepCopyGrid(solvedGrid);
  const cellsToRemove = getCellsToRemove(level);
  
  // Create array of all cell positions and shuffle them
  const cellPositions = [];
  for (let i = 0; i < 81; i++) {
    cellPositions.push(i);
  }
  const shuffledPositions = shuffleArray(cellPositions);
  
  let removedCount = 0;
  
  for (const position of shuffledPositions) {
    if (removedCount >= cellsToRemove) break;
    
    const row = Math.floor(position / 9);
    const col = position % 9;
    
    if (puzzle[row][col] === 0) continue; // Already removed
    
    // Temporarily remove the cell
    const backup = puzzle[row][col];
    puzzle[row][col] = 0;
    
    // Check if puzzle still has unique solution
    const solutionCount = countSolutions(puzzle, 2);
    
    if (solutionCount === 1) {
      removedCount++;
    } else {
      // Restore the cell if it doesn't maintain unique solution
      puzzle[row][col] = backup;
    }
  }
  
  return puzzle;
}

/**
 * Fast Sudoku generator (optimized version)
 * Generates puzzles more quickly by removing cells more aggressively
 */
export function generateFastSudoku(level: Difficulty): SudokuGrid {
  // Step 1: Create a fully solved Sudoku grid
  const solvedGrid = createEmptyGrid();
  fillGrid(solvedGrid);
  
  // Step 2: Create puzzle by removing cells
  const puzzle = deepCopyGrid(solvedGrid);
  const cellsToRemove = getCellsToRemove(level);
  
  // Create array of all cell positions and shuffle them
  const cellPositions = [];
  for (let i = 0; i < 81; i++) {
    cellPositions.push(i);
  }
  const shuffledPositions = shuffleArray(cellPositions);
  
  // Remove cells more aggressively (faster but still maintains validity)
  let removedCount = 0;
  
  for (const position of shuffledPositions) {
    if (removedCount >= cellsToRemove) break;
    
    const row = Math.floor(position / 9);
    const col = position % 9;
    
    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      removedCount++;
    }
  }
  
  return puzzle;
}
