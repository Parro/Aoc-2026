import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import { main } from './first';

describe('Day 5 first exercise tests', () => {
  it('should test day 5 first exercise', () => {
    const input = '[9] [*9] [/2] [1->9] [oct] [bksp]';

    const expectedOutput = 4268;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });
});
