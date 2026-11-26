import Tile from './Tile.jsx';
import { WORD_LENGTH, evaluateGuess } from '../utils/gameLogic.js';

export default function Row({ guess, solution, isSubmitted = false, isCurrent = false, shake = false }) {
  const statuses = isSubmitted ? evaluateGuess(guess, solution) : [];
  const tiles = [];
  for (let i = 0; i < WORD_LENGTH; i++) {
    tiles.push(
      <Tile key={i} letter={guess[i] || ''} status={statuses[i]} index={i} />
    );
  }
  return (
    <div className={`row${shake && isCurrent ? ' shake' : ''}`} role="row">
      {tiles}
    </div>
  );
}
