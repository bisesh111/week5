import { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import Modal from './components/Modal.jsx';
import { getRandomSolution, VALID_GUESSES } from './utils/words.js';
import { WORD_LENGTH, MAX_GUESSES, getKeyStatuses } from './utils/gameLogic.js';

export default function App() {
  // Centralized game state
  const [solutionWord, setSolutionWord] = useState(() => getRandomSolution());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS'); // 'IN_PROGRESS' | 'WON' | 'LOST'
  const [message, setMessage] = useState('');
  const [shakeRow, setShakeRow] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const showMessage = useCallback((text) => {
    setMessage(text);
    setShakeRow(true);
  }, []);

  // Clear toast message / shake animation automatically
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => {
      setMessage('');
      setShakeRow(false);
    }, 1500);
    return () => clearTimeout(t);
  }, [message]);

  // Open the end-of-game modal shortly after the final reveal
  useEffect(() => {
    if (gameStatus === 'IN_PROGRESS') {
      setShowModal(false);
      return;
    }
    const t = setTimeout(() => setShowModal(true), 600);
    return () => clearTimeout(t);
  }, [gameStatus]);

  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== 'IN_PROGRESS') return;

      if (key === 'BACKSPACE') {
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (key === 'ENTER') {
        if (currentGuess.length < WORD_LENGTH) {
          showMessage('Not enough letters');
          return;
        }
        if (!VALID_GUESSES.has(currentGuess)) {
          showMessage('Not in word list');
          return;
        }
        const nextGuesses = [...pastGuesses, currentGuess];
        setPastGuesses(nextGuesses);
        setCurrentGuess('');
        if (currentGuess === solutionWord) {
          setGameStatus('WON');
        } else if (nextGuesses.length >= MAX_GUESSES) {
          setGameStatus('LOST');
        }
        return;
      }

      if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
      }
    },
    [gameStatus, currentGuess, pastGuesses, solutionWord, showMessage]
  );

  // Physical keyboard listener (re-bound only when handleKey changes; cleaned up on unmount)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        handleKey('ENTER');
      } else if (e.key === 'Backspace') {
        handleKey('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const restart = () => {
    setSolutionWord(getRandomSolution());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
    setShakeRow(false);
    setShowModal(false);
  };

  const keyStatuses = getKeyStatuses(pastGuesses, solutionWord);

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <button className="new-game" onClick={restart} tabIndex={-1}>
          New Game
        </button>
      </header>

      <div className="toast-area">{message && <div className="toast">{message}</div>}</div>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
        shakeRow={shakeRow}
      />

      <Keyboard onKey={handleKey} keyStatuses={keyStatuses} />

      {showModal && (
        <Modal status={gameStatus} solution={solutionWord} guesses={pastGuesses.length} onRestart={restart} onClose={() => setShowModal(false)} />
      )}

      {gameStatus !== 'IN_PROGRESS' && !showModal && (
        <button className="play-again" onClick={restart} tabIndex={-1}>
          Play Again
        </button>
      )}
    </div>
  );
}
