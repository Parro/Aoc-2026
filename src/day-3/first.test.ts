import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import { main } from './first';

describe('Day 3 first exercise tests', () => {
  it('should test day 3 first exercise - square 1', () => {
    const input = `#...#
.....
.....
.....
#...#`;

    const expectedOutput = 1;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 3 first exercise - square 2', () => {
    const input = `.#..#
.....
.....
.#..#
.....`;

    const expectedOutput = 1;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 3 first exercise - square 3', () => {
    const input = `.....
.....
.##..
.##..
.....`;

    const expectedOutput = 1;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 3 first exercise - square 4', () => {
    const input = `#.###
.##.#
##.##
.#.#.
.##.#`;

    const expectedOutput = 1;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 3 first exercise - square 5', () => {
    const input = `#..#
.##.
.##.
#..#`;

    const expectedOutput = 2;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 5 first exercise - square 6', () => {
    const input = `#...#
.....
..#.#
.....
#.#.#`;

    const expectedOutput = 2;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 5 first exercise - square 7', () => {
    const input = `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`;

    const expectedOutput = 2;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 5 first exercise - square 8', () => {
    const input = `.##..
.##.#
.....
#.##.
..##.
`;

    const expectedOutput = 2;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 5 first exercise - square 9', () => {
    const input = `#.#.#
.....
#.#.#
.....
#.#.#`;

    const expectedOutput = 5;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });

  it('should test day 5 first exercise - square 10', () => {
    const input = `#####
#####
#####
#####
#####`;

    const expectedOutput = 30;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });
});
