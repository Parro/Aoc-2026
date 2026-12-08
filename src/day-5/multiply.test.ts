import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import multiply from './multiply';

describe('Multiply new number to current', () => {
  it('should return the new number multiplied to the previous one', () => {
    const previousNumber = 120;
    const number = 2;

    const expectedOutput = 240;

    const output = multiply({ previousNumber, number });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return 0 if previous number is 0', () => {
    const previousNumber = 0;
    const number = 1;

    const expectedOutput = 0;

    const output = multiply({ previousNumber, number });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
