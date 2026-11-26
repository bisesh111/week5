const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
];

export default function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard">
      {ROWS.map((row, r) => (
        <div className="keyboard-row" key={r}>
          {row.map((k) => {
            const status = keyStatuses[k] || '';
            const wide = k === 'ENTER' || k === 'BACKSPACE';
            return (
              <button
                key={k}
                type="button"
                tabIndex={-1}
                className={`key ${status}${wide ? ' wide' : ''}`}
                onClick={() => onKey(k)}
              >
                {k === 'BACKSPACE' ? '⌫' : k}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
