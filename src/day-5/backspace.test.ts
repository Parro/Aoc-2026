import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import backspace from './backspace';

describe('Remove last digit from previous number', () => {
  it('should return the new number removing last digit', () => {
    const previousNumber = 26;

    const expectedOutput = 2;

    const output = backspace({ previousNumber });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should return 0 if previous one is 0', () => {
    const previousNumber = 0;

    const expectedOutput = 0;

    const output = backspace({ previousNumber });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
