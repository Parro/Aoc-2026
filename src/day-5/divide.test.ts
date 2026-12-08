import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import divide from './divide';

describe('Divide previous number divided by new number', () => {
  it('should return previous number divided by new number', () => {
    const previousNumber = 112;
    const number = 7;

    const expectedOutput = 16;

    const output = divide({ previousNumber, number });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return previous number divided by new number rounded down', () => {
    const previousNumber = 16;
    const number = 7;

    const expectedOutput = 2;

    const output = divide({ previousNumber, number });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
