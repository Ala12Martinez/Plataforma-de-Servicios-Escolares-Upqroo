import { formatPeriod } from "../../utils/formatPeriod";

describe('formatPeriod', () => {
  test('formats a valid period for January - April', () => {
    const result = formatPeriod(2201);
    expect(result).toBe('Enero - Abril 2022');
  });

  test('formats a valid period for May - August', () => {
    const result = formatPeriod(2312);
    expect(result).toBe('Mayo - Agosto 2031');
  });

  test('formats a valid period for September - December', () => {
    const result = formatPeriod(2403);
    expect(result).toBe('Septiembre - Diciembre 2024');
  });

  test('throws an error for an invalid trimester', () => {
    expect(() => formatPeriod(2404)).toThrow('Invalid trimester');
  });

  test('throws an error for an invalid period format (not 4 digits)', () => {
    expect(() => formatPeriod(203)).toThrow('Invalid period format');
    expect(() => formatPeriod(22012)).toThrow('Invalid period format');
  });
});
