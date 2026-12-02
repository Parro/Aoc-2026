import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import rearrangeChars from './rearrangeChars';

describe('rearrangeChars tests', () => {
  it('should return the chars ordered by the letters in the waypoints', () => {
    const programChars = ['r', 'y', 'b', 'r', 'y','b'];
    const waypoints = 'roygbv';

    const expectedOutput = ['r', 'r', 'b', 'b', 'y','y'];

    const output = rearrangeChars({ programChars, waypoints });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
