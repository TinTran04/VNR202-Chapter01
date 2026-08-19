import assert from 'node:assert/strict';
import { getShuffledOptions } from '../src/utils/dialogueOptions.ts';

const baseOptions = [
  { key: 'A', label: 'best', quality: 'best' },
  { key: 'B', label: 'partial', quality: 'partial' },
  { key: 'C', label: 'wrong 1', quality: 'wrong' },
  { key: 'D', label: 'wrong 2', quality: 'wrong' },
];

const shuffled = getShuffledOptions(baseOptions, 'ch1_q1');

assert.deepEqual(
  shuffled.map((option) => option.key),
  ['A', 'B', 'C', 'D'],
  'display keys should be reassigned to A-D after shuffling',
);
assert.deepEqual(
  shuffled.map((option) => option.quality).sort(),
  ['best', 'partial', 'wrong', 'wrong'],
  'shuffle should preserve answer qualities',
);
assert.notEqual(
  shuffled.findIndex((option) => option.quality === 'best'),
  0,
  'best answer should not always remain at A',
);
assert.deepEqual(
  getShuffledOptions(baseOptions, 'ch1_q1').map((option) => option.label),
  shuffled.map((option) => option.label),
  'same node should shuffle deterministically for stable rendering',
);

console.log('Dialogue option shuffle ok');
