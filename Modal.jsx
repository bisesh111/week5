export default function Modal({ status, solution, guesses, onRestart, onClose }) {
  const won = status === 'WON';
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <h2>{won ? 'You Won! 🎉' : 'Game Over'}</h2>
        {won ? (
          <p>
            You found <strong>{solution}</strong> in {guesses} {guesses === 1 ? 'guess' : 'guesses'}.
          </p>
        ) : (
          <p>
            The word was <strong className="reveal">{solution}</strong>.
          </p>
        )}
        <div className="modal-actions">
          <button className="primary" onClick={onRestart}>Play Again</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
