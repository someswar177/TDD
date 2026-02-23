import { expect, describe, it } from 'vitest';
import { sum } from './sum';

describe('sum function', () => {
  it('sum', () => {
    expect(sum(1, 2)).toBe(3);
  });
});
