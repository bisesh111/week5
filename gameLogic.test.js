import assert from 'node:assert/strict';
import { evaluateGuess, getKeyStatuses } from './gameLogic.js';

const C = 'correct', P = 'present', A = 'absent';

assert.deepEqual(evaluateGuess('APPLE', 'APPLE'), [C, C, C, C, C]);
assert.deepEqual(evaluateGuess('CRANE', 'APPLE'), [A, A, P, A, C]);
// duplicate letters: only one P in solution
assert.deepEqual(evaluateGuess('PAPER', 'APPLE'), [P, P, C, P, A]);
assert.deepEqual(evaluateGuess('LLAMA', 'APPLE'), [P, A, P, A, A]);
// only one E in ABIDE: first E yellow, second E gray, D yellow
assert.deepEqual(evaluateGuess('SPEED', 'ABIDE'), [A, A, P, A, P]);
// key statuses never downgrade
const ks = getKeyStatuses(['PAPER', 'APPLE'], 'APPLE');
assert.equal(ks.P, C);
assert.equal(ks.R, A);

console.log('All game logic tests passed.');
