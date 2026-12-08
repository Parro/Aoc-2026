import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import octet from './octet';

describe('Convert a number to base 8', () => {
  it('should return the previous number converted to base 8', () => {
    const previousNumber = 123;

    const expectedOutput = 173;

    const output = octet({ previousNumber });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return the previous number converted to base 8 - 1', () => {
    const previousNumber = 173;

    const expectedOutput = 255;

    const output = octet({ previousNumber });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return the previous number converted to base 8 - 2', () => {
    const previousNumber = 9;

    const expectedOutput = 11;

    const output = octet({ previousNumber });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
