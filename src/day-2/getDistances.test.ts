import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import getDistances from './getDistances';

describe('getDistances tests', () => {
  it('should return the distances of every char in the program for the waypoints', () => {
    const programChars = ['o', 'b', 'b', 'v', 'b'];
    const waypoints = 'roygbv';

    const expectedOutput = [1, 3, 6, 1, 5];

    const output = getDistances({ programChars, waypoints });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
