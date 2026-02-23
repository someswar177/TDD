import { describe, it, expect } from 'vitest';
import { isLeapYear } from './leapYear';

describe('isLeapYear', () => {
  it('returns true when the year is divisible by 4', () => {
    expect(isLeapYear(2004)).toBe(true);
  });

  it('returns false when the year is not divisible by 4', () => {
    expect(isLeapYear(2001)).toBe(false);
  });

  it('returns false when the year is divisible by 100, by 4 and not by 400', () => {
    expect(isLeapYear(1700)).toBe(false);
  });

  it('returns true when the year is divisible by 400', () => {
    expect(isLeapYear(1200)).toBe(true);
  });
});
