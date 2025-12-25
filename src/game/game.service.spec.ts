import { Test, TestingModule } from '@nestjs/testing';
import { GameService } from './game.service';

describe('GameService', () => {
  let service: GameService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GameService],
    }).compile();

    service = module.get<GameService>(GameService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should initialize with a valid board', () => {
    const board = service.getBoard();
    expect(board.length).toBe(16);
    expect(board).toContain(0);
    expect(board).toContain(15);
    // Check uniqueness
    const set = new Set(board);
    expect(set.size).toBe(16);
  });

  describe('Movement Logic', () => {
    // Board Layout by Index:
    // 0  1  2  3
    // 4  5  6  7
    // 8  9  10 11
    // 12 13 14 15

    it('should move UP (Blank moves DOWN)', () => {
      // Set blank at 0 (0,0)
      // [ 0, 1, 2, 3, ... ]
      // UP means tile below (index 4) moves UP to 0. Blank moves to 4.
      const board = Array.from({ length: 16 }, (_, i) => i);
      service.setBoard(board); // Blank at 0
      
      const moved = service.move('UP');
      expect(moved).toBe(true);
      const newBoard = service.getBoard();
      expect(newBoard[0]).toBe(4); // Tile 4 moved up
      expect(newBoard[4]).toBe(0); // Blank moved down
    });

    it('should NOT move UP if blank is at bottom (Row 3)', () => {
      // Blank at 12 (3,0)
      const board = Array.from({ length: 16 }, (_, i) => i);
      board[0] = 12; board[12] = 0; // Swap to put blank at 12
      service.setBoard(board);

      const moved = service.move('UP');
      expect(moved).toBe(false); // Can't move blank down further
    });

    it('should move DOWN (Blank moves UP)', () => {
      // Blank at 4 (1,0)
      const board = Array.from({ length: 16 }, (_, i) => i);
      board[0] = 4; board[4] = 0;
      service.setBoard(board);

      const moved = service.move('DOWN');
      expect(moved).toBe(true);
      const newBoard = service.getBoard();
      expect(newBoard[0]).toBe(0); // Blank moved up
      expect(newBoard[4]).toBe(4); // Tile 4 moved down
    });

    it('should move LEFT (Blank moves RIGHT)', () => {
      // Blank at 0 (0,0)
      const board = Array.from({ length: 16 }, (_, i) => i);
      service.setBoard(board);

      const moved = service.move('LEFT');
      expect(moved).toBe(true);
      const newBoard = service.getBoard();
      expect(newBoard[0]).toBe(1); // Tile 1 moved Left
      expect(newBoard[1]).toBe(0); // Blank moved Right
    });

    it('should move RIGHT (Blank moves LEFT)', () => {
      // Blank at 1 (0,1)
      const board = Array.from({ length: 16 }, (_, i) => i);
      board[0] = 1; board[1] = 0;
      service.setBoard(board);

      const moved = service.move('RIGHT');
      expect(moved).toBe(true);
      const newBoard = service.getBoard();
      expect(newBoard[0]).toBe(0); // Blank moved Left
      expect(newBoard[1]).toBe(1); // Tile 1 moved Right
    });
  });

  describe('Win Condition', () => {
    it('should return true for solved board', () => {
      // 1..15, 0
      const solved = [...Array.from({ length: 15 }, (_, i) => i + 1), 0];
      service.setBoard(solved);
      expect(service.isSolved()).toBe(true);
    });

    it('should return false for unsolved board', () => {
      const solved = [...Array.from({ length: 15 }, (_, i) => i + 1), 0];
      // Swap last two
      [solved[13], solved[14]] = [solved[14], solved[13]]; // 14, 15 -> 15, 14
      service.setBoard(solved);
      expect(service.isSolved()).toBe(false);
    });
  });
});
