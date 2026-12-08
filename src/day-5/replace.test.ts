import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import replace from './replace';

describe('Replace a number with another', () => {
  it('should return the new number with the digit replaced', () => {
    const previousNumber = 101;
    const searchNumber = 1;
    const replaceNumber = 8;

    const expectedOutput = 808;

    const output = replace({ previousNumber, searchNumber, replaceNumber });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return the new number with the digit replaced - 1', () => {
    const previousNumber = 0;
    const searchNumber = 0;
    const replaceNumber = 8;

    const expectedOutput = 8;

    const output = replace({ previousNumber, searchNumber, replaceNumber });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
