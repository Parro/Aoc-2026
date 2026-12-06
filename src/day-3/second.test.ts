import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import { main } from './second';

describe('Day 3 second exercise tests', () => {
//   it('should test day 3 second exercise - square 1', () => {
//     const input = `#...#
// .....
// .....
// .....
// #...#`;

//     const expectedOutput = 1;

//     const output = main(input);

//     assert.strictEqual(output, expectedOutput);
//   });

//   it('should test day 3 second exercise - square 2', () => {
//     const input = `.#...
// ....#
// .....
// #....
// ...#.`;

//     const expectedOutput = 1;

//     const output = main(input);

//     assert.strictEqual(output, expectedOutput);
//   });

//   it('should test day 3 second exercise - square 3', () => {
//     const input = `..#..
// .....
// #...#
// .....
// ..#..`;

//     const expectedOutput = 1;

//     const output = main(input);

//     assert.strictEqual(output, expectedOutput);
//   });

//   it('should test day 3 second exercise - square 4', () => {
//     const input = `....#..
// .......
// #......
// .......
// ......#
// .......
// ..#....`;

//     const expectedOutput = 1;

//     const output = main(input);

//     assert.strictEqual(output, expectedOutput);
//   });

  it('should test day 3 second exercise - square 5', () => {
    const input = `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`;

    const expectedOutput = 6;

    const output = main(input);

    assert.strictEqual(output, expectedOutput);
  });
});
