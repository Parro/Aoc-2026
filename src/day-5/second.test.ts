import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import { main } from './second';

describe('Day 5 second exercise tests', () => {
  it('should test day 5 second exercise', () => {
    const input = '[9] [*9] [/2] [1->9] [oct] [bksp]';

    const expectedOutput = 35332647;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });
});
