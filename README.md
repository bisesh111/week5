# Wordle Clone (React)

A functional Wordle clone built with React 18 and Vite.

## Run it

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm test         # unit checks for the tile-evaluation logic
```

## Structure

```
src/
  App.jsx                 central state + input handling
  components/
    GameBoard.jsx         6 rows
    Row.jsx               5 tiles, evaluates submitted guesses
    Tile.jsx              single letter tile (correct / present / absent)
    Keyboard.jsx          on-screen keyboard with synced colors
    Modal.jsx             win / game-over modal
  utils/
    gameLogic.js          evaluateGuess (handles duplicate letters), key status map
    words.js              solution pool + valid guess list
  styles.css              conditional .correct / .present / .absent classes
```

## State (in App.jsx)

`solutionWord`, `currentGuess`, `pastGuesses`, `gameStatus` (`'IN_PROGRESS' | 'WON' | 'LOST'`).
