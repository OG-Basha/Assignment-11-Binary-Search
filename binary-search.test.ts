import { expect, test } from 'vitest';
import { binarySearch, numbers } from './binary-search';

test('finds 999.85 at index 999', () => {
    expect(binarySearch(numbers, 999.85)).toBe(999);
});

test('reutrns undefined when the target is missing', () => {
    expect(binarySearch(numbers, -1)).toBeUndefined();
});