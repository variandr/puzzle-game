# 15 Puzzle Game (CLI)

A terminal-based 15-puzzle game built with **TypeScript** and **NestJS**.
![example](public/example.png)
## How to Play

1.  **Objective**: Order the tiles from 1 to 15, leaving the empty space (0) at the bottom-right.
2.  **Controls**:
    *   **Arrow Keys** or **W/A/S/D**: Move tiles.
    *   **Q** or **Ctrl+C**: Quit the game.
3.  **Rules**: You can slide a tile into the empty space if it is adjacent to it.

## Installation

```bash
$ npm install
```

## Running the Game

To start the game in the terminal:

```bash
$ npm start
```

## Development

### Run Unit Tests

```bash
$ npm test
```

### Build for Production

```bash
$ npm run build
$ npm run start:prod
```

## Project Structure

*   `src/game/game.service.ts`: Core game logic (Board state, Solvability check, Movement).
*   `src/game/cli/cli.service.ts`: CLI rendering and input handling.
*   `src/main.ts`: Entry point (Bootstraps the CLI application).

---
P.S. added comments, so you could understand the logic faster

P.S.P.S. I was able to solve this puzzle in 3m 13sec (first try), can you beat me?