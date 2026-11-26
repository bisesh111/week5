export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export const STATUS = {
  CORRECT: 'correct',
  PRESENT: 'present',
  ABSENT: 'absent',
};

/**
 * Evaluate a guess against the solution using classic Wordle rules,
 * including correct handling of duplicate letters.
 * Returns an array of 5 statuses.
 */
export function evaluateGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill(STATUS.ABSENT);
  const remaining = {};

  // Pass 1: greens, and count unmatched solution letters.
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) {
      result[i] = STATUS.CORRECT;
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  // Pass 2: yellows, consuming remaining letter counts.
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === STATUS.CORRECT) continue;
    const letter = guess[i];
    if (remaining[letter] > 0) {
      result[i] = STATUS.PRESENT;
      remaining[letter] -= 1;
    }
  }

  return result;
}

const PRIORITY = { [STATUS.ABSENT]: 1, [STATUS.PRESENT]: 2, [STATUS.CORRECT]: 3 };

/**
 * Build a map letter -> best known status across all past guesses,
 * so a key never downgrades (green stays green).
 */
export function getKeyStatuses(pastGuesses, solution) {
  const map = {};
  for (const guess of pastGuesses) {
    const evaluation = evaluateGuess(guess, solution);
    guess.split('').forEach((letter, i) => {
      const current = map[letter];
      if (!current || PRIORITY[evaluation[i]] > PRIORITY[current]) {
        map[letter] = evaluation[i];
      }
    });
  }
  return map;
}
