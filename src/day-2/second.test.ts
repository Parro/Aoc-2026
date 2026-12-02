import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import { main } from './second';

describe('Day 2 second exercise tests', () => {
  it('should test day 2 second exercise - program 1', () => {
    const input = 'rybryb';

    const expectedOutput = 32;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 2 second exercise - program 2', () => {
    const input = 'vrvbvg';

    const expectedOutput = 33;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 2 second exercise - program 3', () => {
    const input = 'groovyyoyo';

    const expectedOutput = 55;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 2 second exercise - program 4', () => {
    const input = 'roygbvroygbvroygbv';

    const expectedOutput = 103;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });
});
