import { formatDate } from "../../utils/formatDate";

describe('formatDate', () => {
  test('formats a valid date string correctly', () => {
    const result = formatDate('2024-11-15');
    expect(result).toBe('15-11-2024');
  });

  test('pads single digit day and month correctly', () => {
    const result = formatDate('2024-04-05');
    expect(result).toBe('05-04-2024');
  });

  test('formats a date string for December correctly', () => {
    const result = formatDate('2024-12-25');
    expect(result).toBe('25-12-2024');
  });

  test('formats a date string for January correctly', () => {
    const result = formatDate('2024-01-01');
    expect(result).toBe('01-01-2024');
  });

  test('handles an invalid date string', () => {
    expect(() => formatDate('invalid-date')).toThrow();
  });
});
