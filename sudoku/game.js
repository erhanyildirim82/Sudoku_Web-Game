/* ============================================================================
   SUDOKU - GAME LOGIC
   Backtracking Algorithm with Unique Solution Generation
   ============================================================================ */

'use strict';

// ============================================================================
// GAME CONSTANTS
// ============================================================================
const GRID_SIZE = 9;
const BOX_SIZE = 3;
const MAX_ERRORS = 3;

// Difficulty settings: number of clues (filled cells)
const DIFFICULTY_SETTINGS = {
    easy: { clues: 38, name: 'EASY' },
    medium: { clues: 32, name: 'MEDIUM' },
    hard: { clues: 26, name: 'HARD' },
    expert: { clues: 22, name: 'EXPERT' }
};

// ============================================================================
// GAME STATE
// ============================================================================
let solution = [];      // Complete solved grid (answer key)
let puzzle = [];        // Current puzzle with holes
let userGrid = [];      // User's current progress
let givenCells = [];    // Boolean array: true if cell was given (not editable)
let selectedCell = -1;  // Currently selected cell index (0-80)
let currentDifficulty = 'easy';
let errors = 0;
let hintsUsed = 0;
let gameRunning = false;
let timerInterval = null;
let elapsedSeconds = 0;

// Best times per difficulty
let bestTimes = {
    easy: parseInt(localStorage.getItem('sudokuBest_easy')) || 0,
    medium: parseInt(localStorage.getItem('sudokuBest_medium')) || 0,
    hard: parseInt(localStorage.getItem('sudokuBest_hard')) || 0,
    expert: parseInt(localStorage.getItem('sudokuBest_expert')) || 0
};

// ============================================================================
// SUDOKU GENERATOR - BACKTRACKING ALGORITHM
// ============================================================================

/**
 * Fisher-Yates shuffle algorithm
 */
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * Check if placing num at (row, col) is valid
 */
function isValid(grid, row, col, num) {
    // Check row
    for (let x = 0; x < GRID_SIZE; x++) {
        if (grid[row][x] === num) return false;
    }

    // Check column
    for (let x = 0; x < GRID_SIZE; x++) {
        if (grid[x][col] === num) return false;
    }

    // Check 3x3 box
    const boxRow = Math.floor(row / BOX_SIZE) * BOX_SIZE;
    const boxCol = Math.floor(col / BOX_SIZE) * BOX_SIZE;
    for (let i = 0; i < BOX_SIZE; i++) {
        for (let j = 0; j < BOX_SIZE; j++) {
            if (grid[boxRow + i][boxCol + j] === num) return false;
        }
    }

    return true;
}

/**
 * Solve the Sudoku using backtracking
 * Returns true if solved, false otherwise
 */
function solveSudoku(grid) {
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            if (grid[row][col] === 0) {
                // Try numbers in random order for variety
                const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
                for (const num of numbers) {
                    if (isValid(grid, row, col, num)) {
                        grid[row][col] = num;
                        if (solveSudoku(grid)) {
                            return true;
                        }
                        grid[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

/**
 * Count solutions (used for uniqueness check)
 * Stops at 2 to save time
 */
function countSolutions(grid, count = { value: 0 }) {
    if (count.value >= 2) return count.value;

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            if (grid[row][col] === 0) {
                for (let num = 1; num <= 9; num++) {
                    if (isValid(grid, row, col, num)) {
                        grid[row][col] = num;
                        countSolutions(grid, count);
                        grid[row][col] = 0;
                        if (count.value >= 2) return count.value;
                    }
                }
                return count.value;
            }
        }
    }
    count.value++;
    return count.value;
}

/**
 * Fill diagonal 3x3 boxes (Box 0, 4, 8)
 * These don't interfere with each other, so we can fill them freely
 */
function fillDiagonalBoxes(grid) {
    for (let box = 0; box < GRID_SIZE; box += BOX_SIZE) {
        const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        let idx = 0;
        for (let i = 0; i < BOX_SIZE; i++) {
            for (let j = 0; j < BOX_SIZE; j++) {
                grid[box + i][box + j] = numbers[idx++];
            }
        }
    }
}

/**
 * Generate a complete valid Sudoku grid
 */
function generateFullGrid() {
    const grid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));

    // Optimization: Fill diagonal boxes first (they don't affect each other)
    fillDiagonalBoxes(grid);

    // Solve the rest
    solveSudoku(grid);

    return grid;
}

/**
 * Create puzzle by removing numbers (digging holes)
 * Ensures unique solution
 */
function createPuzzle(fullGrid, cluesCount) {
    // Deep copy the grid
    const puzzleGrid = fullGrid.map(row => [...row]);

    // Get all cell positions and shuffle them
    const positions = [];
    for (let i = 0; i < 81; i++) {
        positions.push(i);
    }
    const shuffledPositions = shuffleArray(positions);

    let cellsToRemove = 81 - cluesCount;
    let removed = 0;

    for (const pos of shuffledPositions) {
        if (removed >= cellsToRemove) break;

        const row = Math.floor(pos / GRID_SIZE);
        const col = pos % GRID_SIZE;
        const backup = puzzleGrid[row][col];

        // Try removing this cell
        puzzleGrid[row][col] = 0;

        // Check if puzzle still has unique solution
        const testGrid = puzzleGrid.map(r => [...r]);
        const solutions = countSolutions(testGrid);

        if (solutions === 1) {
            removed++;
        } else {
            // Restore the cell - removing it creates multiple solutions
            puzzleGrid[row][col] = backup;
        }
    }

    return puzzleGrid;
}

/**
 * Generate a new Sudoku puzzle
 */
function generatePuzzle(difficulty) {
    const settings = DIFFICULTY_SETTINGS[difficulty];

    // Generate complete grid
    solution = generateFullGrid();

    // Create puzzle by removing cells
    puzzle = createPuzzle(solution, settings.clues);

    // Initialize user grid and given cells
    userGrid = puzzle.map(row => [...row]);
    givenCells = [];
    for (let i = 0; i < 81; i++) {
        const row = Math.floor(i / GRID_SIZE);
        const col = i % GRID_SIZE;
        givenCells.push(puzzle[row][col] !== 0);
    }
}

// ============================================================================
// UI RENDERING
// ============================================================================

/**
 * Render the Sudoku board
 */
function renderBoard() {
    const board = document.getElementById('sudokuBoard');
    board.innerHTML = '';

    for (let i = 0; i < 81; i++) {
        const row = Math.floor(i / GRID_SIZE);
        const col = i % GRID_SIZE;
        const value = userGrid[row][col];

        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.index = i;

        if (value !== 0) {
            cell.textContent = value;
        }

        if (givenCells[i]) {
            cell.classList.add('given');
        } else {
            cell.classList.add('user-input');
        }

        // Click handler
        cell.addEventListener('click', () => selectCell(i));

        board.appendChild(cell);
    }

    updateCellHighlights();
}

/**
 * Select a cell
 */
function selectCell(index) {
    if (!gameRunning) return;

    selectedCell = index;
    updateCellHighlights();

    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

/**
 * Update cell highlights (selected, same row/col/box, same number)
 */
function updateCellHighlights() {
    const cells = document.querySelectorAll('.cell');

    cells.forEach((cell, i) => {
        cell.classList.remove('selected', 'highlighted', 'same-number', 'error', 'success');

        if (selectedCell === -1) return;

        const selectedRow = Math.floor(selectedCell / GRID_SIZE);
        const selectedCol = selectedCell % GRID_SIZE;
        const cellRow = Math.floor(i / GRID_SIZE);
        const cellCol = i % GRID_SIZE;
        const selectedBox = Math.floor(selectedRow / BOX_SIZE) * BOX_SIZE + Math.floor(selectedCol / BOX_SIZE);
        const cellBox = Math.floor(cellRow / BOX_SIZE) * BOX_SIZE + Math.floor(cellCol / BOX_SIZE);

        // Selected cell
        if (i === selectedCell) {
            cell.classList.add('selected');
        }
        // Same row, column, or box
        else if (cellRow === selectedRow || cellCol === selectedCol || cellBox === selectedBox) {
            cell.classList.add('highlighted');
        }

        // Same number highlighting
        const selectedValue = userGrid[selectedRow][selectedCol];
        const cellValue = userGrid[cellRow][cellCol];
        if (selectedValue !== 0 && cellValue === selectedValue && i !== selectedCell) {
            cell.classList.add('same-number');
        }
    });
}

/**
 * Input a number into the selected cell
 */
function inputNumber(num) {
    if (!gameRunning || selectedCell === -1) return;
    if (givenCells[selectedCell]) return; // Can't edit given cells

    const row = Math.floor(selectedCell / GRID_SIZE);
    const col = selectedCell % GRID_SIZE;

    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(15);
    }

    if (num === 0) {
        // Delete
        userGrid[row][col] = 0;
    } else {
        // Check if correct
        if (solution[row][col] === num) {
            userGrid[row][col] = num;

            // Check if puzzle is complete
            if (isPuzzleSolved()) {
                gameWon();
            }
        } else {
            // Wrong number
            userGrid[row][col] = num;
            errors++;
            updateErrorDisplay();

            // Show error animation
            const cell = document.querySelector(`.cell[data-index="${selectedCell}"]`);
            cell.classList.add('error');

            // Stronger haptic for error
            if (navigator.vibrate) {
                navigator.vibrate([50, 30, 50]);
            }

            // Check if game over
            if (errors >= MAX_ERRORS) {
                gameLost();
            }
        }
    }

    renderBoard();
    selectCell(selectedCell); // Re-select to update highlights
}

/**
 * Check if puzzle is solved
 */
function isPuzzleSolved() {
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            if (userGrid[row][col] !== solution[row][col]) {
                return false;
            }
        }
    }
    return true;
}

/**
 * Give a hint (reveal one cell)
 */
function giveHint() {
    if (!gameRunning) return;

    // Find empty or wrong cells
    const emptyCells = [];
    for (let i = 0; i < 81; i++) {
        const row = Math.floor(i / GRID_SIZE);
        const col = i % GRID_SIZE;
        if (!givenCells[i] && userGrid[row][col] !== solution[row][col]) {
            emptyCells.push(i);
        }
    }

    if (emptyCells.length === 0) return;

    // Pick a random empty cell
    const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const row = Math.floor(randomIndex / GRID_SIZE);
    const col = randomIndex % GRID_SIZE;

    // Fill it with the correct value
    userGrid[row][col] = solution[row][col];
    givenCells[randomIndex] = true; // Mark as given so it can't be edited
    hintsUsed++;

    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate([20, 10, 20]);
    }

    renderBoard();
    selectCell(randomIndex);

    // Check if solved
    if (isPuzzleSolved()) {
        gameWon();
    }
}

// ============================================================================
// TIMER
// ============================================================================

function startTimer() {
    elapsedSeconds = 0;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        elapsedSeconds++;
        updateTimerDisplay();
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
    document.getElementById('timer').textContent =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// ============================================================================
// GAME FLOW
// ============================================================================

function updateErrorDisplay() {
    const errorElement = document.getElementById('errors');
    errorElement.textContent = `${errors}/${MAX_ERRORS}`;
    if (errors > 0) {
        errorElement.classList.add('error');
    } else {
        errorElement.classList.remove('error');
    }
}

function updateDifficultyDisplay() {
    document.getElementById('difficulty').textContent = DIFFICULTY_SETTINGS[currentDifficulty].name;
}

/**
 * Start a new game
 */
function startGame(difficulty) {
    currentDifficulty = difficulty;
    errors = 0;
    hintsUsed = 0;
    selectedCell = -1;
    gameRunning = true;

    // Hide difficulty screen
    document.getElementById('difficultyScreen').classList.add('hidden');

    // Generate puzzle
    generatePuzzle(difficulty);

    // Render
    renderBoard();
    updateErrorDisplay();
    updateDifficultyDisplay();

    // Start timer
    stopTimer();
    startTimer();

    // Scroll to board on mobile
    scrollToBoard();
}

function scrollToBoard() {
    if (window.innerWidth < 768) {
        const board = document.querySelector('.game-board-container');
        if (board) {
            setTimeout(() => {
                board.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300);
        }
    }
}

/**
 * Game won
 */
function gameWon() {
    gameRunning = false;
    stopTimer();

    // Update best time
    const currentBest = bestTimes[currentDifficulty];
    if (currentBest === 0 || elapsedSeconds < currentBest) {
        bestTimes[currentDifficulty] = elapsedSeconds;
        localStorage.setItem(`sudokuBest_${currentDifficulty}`, elapsedSeconds);
    }

    // Show game over screen
    document.getElementById('gameOverTitle').textContent = 'PUZZLE SOLVED!';
    document.getElementById('gameOverTitle').classList.remove('failed');
    document.getElementById('finalTime').textContent = formatTime(elapsedSeconds);
    document.getElementById('finalDifficulty').textContent = DIFFICULTY_SETTINGS[currentDifficulty].name;
    document.getElementById('gameOverScreen').classList.add('active');

    // Success haptic
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100, 50, 200]);
    }
}

/**
 * Game lost (too many errors)
 */
function gameLost() {
    gameRunning = false;
    stopTimer();

    // Show game over screen
    document.getElementById('gameOverTitle').textContent = 'GAME OVER';
    document.getElementById('gameOverTitle').classList.add('failed');
    document.getElementById('finalTime').textContent = formatTime(elapsedSeconds);
    document.getElementById('finalDifficulty').textContent = DIFFICULTY_SETTINGS[currentDifficulty].name;
    document.getElementById('gameOverScreen').classList.add('active');

    // Failure haptic
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
    }
}

/**
 * Show difficulty selection
 */
function showDifficultyScreen() {
    stopTimer();
    gameRunning = false;
    document.getElementById('gameOverScreen').classList.remove('active');
    document.getElementById('difficultyScreen').classList.remove('hidden');
}


// ============================================================================
// EVENT LISTENERS
// ============================================================================

// Difficulty buttons
document.querySelectorAll('.btn-difficulty').forEach(btn => {
    btn.addEventListener('click', () => {
        const difficulty = btn.dataset.difficulty;
        startGame(difficulty);
    });
});

// Numpad buttons
document.querySelectorAll('.numpad-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const value = parseInt(btn.dataset.value);
        inputNumber(value);
    });
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;

    // Number keys 1-9
    if (e.key >= '1' && e.key <= '9') {
        e.preventDefault();
        inputNumber(parseInt(e.key));
    }
    // Delete/Backspace
    else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === '0') {
        e.preventDefault();
        inputNumber(0);
    }
    // Arrow keys for navigation
    else if (e.key.startsWith('Arrow') && selectedCell !== -1) {
        e.preventDefault();
        let newIndex = selectedCell;

        switch (e.key) {
            case 'ArrowUp':
                if (selectedCell >= GRID_SIZE) newIndex = selectedCell - GRID_SIZE;
                break;
            case 'ArrowDown':
                if (selectedCell < 72) newIndex = selectedCell + GRID_SIZE;
                break;
            case 'ArrowLeft':
                if (selectedCell % GRID_SIZE > 0) newIndex = selectedCell - 1;
                break;
            case 'ArrowRight':
                if (selectedCell % GRID_SIZE < 8) newIndex = selectedCell + 1;
                break;
        }

        selectCell(newIndex);
    }
});

// Header buttons
document.getElementById('restartBtn').addEventListener('click', showDifficultyScreen);
document.getElementById('hintBtn').addEventListener('click', giveHint);
document.getElementById('playAgainBtn').addEventListener('click', showDifficultyScreen);

// ============================================================================
// INITIALIZATION
// ============================================================================

// Show difficulty screen on load
window.addEventListener('load', () => {
    document.getElementById('difficultyScreen').classList.remove('hidden');
});
