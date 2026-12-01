import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import sortNumbers from './sortNumbers';

describe('Sort array of number by occurrences', () => {
  it('should return the number sorted by most found in descending order', () => {
    const numbers = ['1', '2', '2', '2', '3', '3'];

    const expectedOutput = [
      ['2', 3],
      ['3', 2],
      ['1', 1],
    ];

    const output = sortNumbers({ numbers, order: 'desc' });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return the number sorted by most found in ascending order', () => {
    const numbers = ['1', '2', '2', '2', '3', '3'];

    const expectedOutput = [
      ['1', 1],
      ['3', 2],
      ['2', 3],
    ];

    const output = sortNumbers({ numbers, order: 'asc' });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
