import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import { main } from './first';

describe('Day 2 first exercise tests', () => {
  it('should test day 2 first exercise - program 1', () => {
    const input = 'obbvb';

    const expectedOutput = 16;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 2 first exercise - program 2', () => {
    const input = 'roygbv';

    const expectedOutput = 11;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 2 first exercise - program 3', () => {
    const input = 'vbgyor';

    const expectedOutput = 30;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 2 first exercise - program 4', () => {
    const input = 'vvvvvv';

    const expectedOutput = 35;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });
});
