import { Injectable } from '@nestjs/common';

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

@Injectable()
export class GameService {
  private board: number[];
  private readonly size = 4;

  constructor() {
    this.initialize();
  }

  // Initialize the game with a shuffled, solvable board
  initialize() {
    do {
      this.board = this.createShuffledBoard();
    } while (!this.isSolvable(this.board));
  }

  getBoard(): number[] {
    return [...this.board];
  }

  // Helper for testing to force a specific state
  setBoard(board: number[]) {
    if (board.length !== 16) throw new Error('Invalid board size');
    this.board = [...board];
  }

  // Check if the board is in the winning state (1-15 followed by 0)
  isSolved(): boolean {
    for (let i = 0; i < this.board.length - 1; i++) {
      if (this.board[i] !== i + 1) return false;
    }
    return this.board[this.board.length - 1] === 0;
  }

  /**
   * Moves a tile into the empty space.
   * Directions are from the user's perspective (moving a tile).
   * E.g., 'UP' means the user presses UP, which slides the tile BELOW the empty slot UP into the empty slot.
   */
  move(direction: Direction): boolean {
    const emptyIndex = this.board.indexOf(0);
    const row = Math.floor(emptyIndex / this.size);
    const col = emptyIndex % this.size;

    let targetIndex = -1;

    switch (direction) {
      case 'UP': 
        // Move the tile BELOW the empty slot UP.
        // This effectively moves the empty slot DOWN.
        if (row < this.size - 1) targetIndex = emptyIndex + this.size;
        break;
      case 'DOWN': 
        // Move the tile ABOVE the empty slot DOWN.
        // Empty slot moves UP.
        if (row > 0) targetIndex = emptyIndex - this.size;
        break;
      case 'LEFT': 
        // Move the tile to the RIGHT of the empty slot LEFT.
        // Empty slot moves RIGHT.
        if (col < this.size - 1) targetIndex = emptyIndex + 1;
        break;
      case 'RIGHT': 
        // Move the tile to the LEFT of the empty slot RIGHT.
        // Empty slot moves LEFT.
        if (col > 0) targetIndex = emptyIndex - 1;
        break;
    }

    if (targetIndex !== -1) {
      this.swap(emptyIndex, targetIndex);
      return true;
    }
    return false;
  }

  private createShuffledBoard(): number[] {
    // Fisher-Yates shuffle
    const array = Array.from({ length: 16 }, (_, i) => (i + 1) % 16);
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  /**
   * Determines if a 15-puzzle state is solvable.
   * Based on the number of inversions and the position of the empty tile.
   * Reference: https://www.cs.bham.ac.uk/~mdr/teaching/modules04/java2/TilesSolvability.html
   */
  private isSolvable(board: number[]): boolean {
    let inversions = 0;
    // Filter out the empty tile (0) for inversion counting
    const flatBoard = board.filter((n) => n !== 0);

    for (let i = 0; i < flatBoard.length; i++) {
      for (let j = i + 1; j < flatBoard.length; j++) {
        // An inversion is when a larger number precedes a smaller number
        if (flatBoard[i] > flatBoard[j]) {
          inversions++;
        }
      }
    }

    const emptyIndex = board.indexOf(0);
    // Row from bottom (1-based index)
    const rowFromBottom = this.size - Math.floor(emptyIndex / this.size);

    // If the grid width is even (which is true for 4x4), the puzzle is solvable if:
    // - the blank is on an even row counting from the bottom (rowFromBottom is even) and number of inversions is odd.
    // - the blank is on an odd row counting from the bottom (rowFromBottom is odd) and number of inversions is even.
    if (rowFromBottom % 2 !== 0) {
      return inversions % 2 === 0;
    } else {
      return inversions % 2 !== 0;
    }
  }

  private swap(i: number, j: number) {
    [this.board[i], this.board[j]] = [this.board[j], this.board[i]];
  }
}
