import { Injectable, OnModuleInit } from '@nestjs/common';
import * as readline from 'readline';
import { GameService } from '../game.service';

@Injectable()
export class CliService implements OnModuleInit {
  constructor(private readonly gameService: GameService) {}

  onModuleInit() {
    // This lifecycle hook is called when the module initializes.
    // We could bootstrap here, but we are doing it manually in main.ts
  }

  start() {
    this.setupInput();
    this.render();
  }

  private setupInput() {
    // Enable keypress events to handle individual keystrokes (W/A/S/D/Arrows)
    readline.emitKeypressEvents(process.stdin);
    
    // Set raw mode to true so we can capture individual keys without pressing Enter
    if (process.stdin.isTTY) {
      process.stdin.setRawMode(true);
    }

    process.stdin.on('keypress', (str, key) => {
      // Handle exit commands
      if ((key.ctrl && key.name === 'c') || key.name === 'q' || key.name === 'escape') {
        this.exit();
        return;
      }

      const name = key.name;
      let moved = false;

      // Handle movement keys
      // Supporting both Arrow keys and WASD
      switch (name) {
        case 'up':
        case 'w':
          moved = this.gameService.move('UP');
          break;
        case 'down':
        case 's':
          moved = this.gameService.move('DOWN');
          break;
        case 'left':
        case 'a':
          moved = this.gameService.move('LEFT');
          break;
        case 'right':
        case 'd':
          moved = this.gameService.move('RIGHT');
          break;
      }

      if (moved) {
        this.render();
        // Check for win condition after every move
        if (this.gameService.isSolved()) {
            console.log('\n\n✨  CONGRATULATIONS! You solved the puzzle! ✨\n');
            this.exit();
        }
      }
    });
  }

  private render() {
    // Clear the terminal screen using ANSI escape code
    process.stdout.write('\x1Bc');

    console.log('🎮  15 Puzzle Game 🎮\n');
    console.log('Controls: Arrow Keys or W/A/S/D to move tiles.');
    console.log('          Q or Ctrl+C to quit.\n');

    const board = this.gameService.getBoard();
    
    // Render the board with simple ASCII art borders
    console.log('┌────┬────┬────┬────┐');

    for (let row = 0; row < 4; row++) {
      let rowStr = '│';
      for (let col = 0; col < 4; col++) {
        const index = row * 4 + col;
        const value = board[index];
        // 0 represents the empty tile
        const displayValue = value === 0 ? '  ' : value.toString().padStart(2, ' ');
        const cell = ` ${displayValue} `;
        rowStr += cell + '│';
      }
      console.log(rowStr);
      
      // Draw row separators
      if (row < 3) {
        console.log('├────┼────┼────┼────┤');
      }
    }

    // Draw Bottom Border
    console.log('└────┴────┴────┴────┘');
  }

  private exit() {
    console.log('Goodbye!');
    // Restore the terminal to normal mode before exiting
    if (process.stdin.isTTY) {
        process.stdin.setRawMode(false);
    }
    process.exit(0);
  }
}
