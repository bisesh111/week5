export default function Tile({ letter, status, index }) {
  // status: 'correct' | 'present' | 'absent' | undefined (not yet evaluated)
  const classes = ['tile'];
  if (status) classes.push(status, 'flip');
  else if (letter) classes.push('filled');

  return (
    <div
      className={classes.join(' ')}
      style={status ? { animationDelay: `${index * 250}ms` } : undefined}
      role="gridcell"
      aria-label={status ? `${letter} ${status}` : letter || 'empty'}
    >
      {letter}
    </div>
  );
}
