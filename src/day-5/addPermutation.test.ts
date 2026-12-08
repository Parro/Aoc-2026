import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import addPermutations from './addPermutation';

describe('Add elements permutations', () => {
  it('should return an array with all the permutation with a different array - two elements', () => {
    const initial = '[9]';

    const elements = ['[9]', '[/9]', '[*9]'];

    const maxEl = 2;

    const expectedOutput = [
      ['[9]'],
      ['[9]', '[9]'],
      ['[9]', '[/9]'],
      ['[9]', '[*9]'],
    ];

    const output = addPermutations({ initial, elements, maxEl });
    console.log('🚀 ~ output:', output);

    assert.deepStrictEqual(output, expectedOutput);
  });
  it('should return an array with all the permutation with a different array- three elements', () => {
    const initial = '[9]';

    const elements = ['[9]', '[/9]', '[*9]'];

    const maxEl = 3;

    const expectedOutput = [
      ['[9]'],
      ['[9]', '[9]'],
      ['[9]', '[/9]'],
      ['[9]', '[*9]'],
      ['[9]', '[9]', '[9]'],
      ['[9]', '[9]', '[/9]'],
      ['[9]', '[9]', '[*9]'],
      ['[9]', '[/9]', '[9]'],
      ['[9]', '[/9]', '[/9]'],
      ['[9]', '[/9]', '[*9]'],
      ['[9]', '[*9]', '[9]'],
      ['[9]', '[*9]', '[/9]'],
      ['[9]', '[*9]', '[*9]'],
    ];

    const output = addPermutations({ initial, elements, maxEl });
    console.log('🚀 ~ output:', output);

    assert.deepStrictEqual(output, expectedOutput);
  });
});
