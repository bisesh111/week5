import Row from './Row.jsx';
import { MAX_GUESSES } from '../utils/gameLogic.js';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord, shakeRow }) {
  const rows = [];
  for (let i = 0; i < MAX_GUESSES; i++) {
    if (i < pastGuesses.length) {
      rows.push(<Row key={i} guess={pastGuesses[i]} solution={solutionWord} isSubmitted />);
    } else if (i === pastGuesses.length) {
      rows.push(<Row key={i} guess={currentGuess} isCurrent shake={shakeRow} />);
    } else {
      rows.push(<Row key={i} guess="" />);
    }
  }
  return <div className="board" role="grid" aria-label="Game board">{rows}</div>;
}
