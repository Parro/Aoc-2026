import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import concatenate from './concatenate';

describe('Concatenate new number to current', () => {
  it('should return the new number concatenated with the previous one', () => {
    const previousNumber = 120;
    const number = 1;

    const expectedOutput = 1201;

    const output = concatenate({ previousNumber, number });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return only the new number if previous one is 0', () => {
    const previousNumber = 0;
    const number = 1;

    const expectedOutput = 1;

    const output = concatenate({ previousNumber, number });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
