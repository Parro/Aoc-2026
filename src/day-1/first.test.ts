import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import { main } from './first';

describe('Day 1 first exercise tests', () => {
  it('should test day 1 first exercise', () => {
    const input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

    const expectedOutput = 186276;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });
});
