import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';

import pressButton from './pressButton';

describe('Apply rules of pressed button', () => {
  it('should concatenate number if [9]', () => {
    const previousNumber = 10;
    const button = '[9]';

    const expectedOutput = 109;

    const output = pressButton({ previousNumber, button });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should multiply number if [*9]', () => {
    const previousNumber = 10;
    const button = '[*9]';

    const expectedOutput = 90;

    const output = pressButton({ previousNumber, button });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should divide number if [/9]', () => {
    const previousNumber = 10;
    const button = '[/9]';

    const expectedOutput = 1;

    const output = pressButton({ previousNumber, button });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should replace number if [0->9]', () => {
    const previousNumber = 10;
    const button = '[0->9]';

    const expectedOutput = 19;

    const output = pressButton({ previousNumber, button });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should convert number to base 8 if [oct]', () => {
    const previousNumber = 10;
    const button = '[oct]';

    const expectedOutput = 12;

    const output = pressButton({ previousNumber, button });

    assert.deepStrictEqual(output, expectedOutput);
  });

  it('should remove last digit if [bksp]', () => {
    const previousNumber = 10;
    const button = '[bksp]';

    const expectedOutput = 1;

    const output = pressButton({ previousNumber, button });

    assert.deepStrictEqual(output, expectedOutput);
  });
});
