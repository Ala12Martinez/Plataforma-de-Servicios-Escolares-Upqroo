import { formatPeriod } from 'src/utils/formatPeriod';

describe('formatPeriod', () => {
  it('debería retornar "Enero - Abril 2023" para el período 1231', () => {
    expect(formatPeriod(1231)).toBe('Enero - Abril 2023');
  });

  it('debería retornar "Mayo - Agosto 2024" para el período 1242', () => {
    expect(formatPeriod(1242)).toBe('Mayo - Agosto 2024');
  });

  it('debería retornar "Septiembre - Diciembre 2025" para el período 1253', () => {
    expect(formatPeriod(1253)).toBe('Septiembre - Diciembre 2025');
  });

  it('debería lanzar un error "Invalid period format" para un período con formato incorrecto', () => {
    expect(() => formatPeriod(125)).toThrowError(
      new Error('Invalid period format'),
    );
    expect(() => formatPeriod(12345)).toThrowError(
      new Error('Invalid period format'),
    );
    expect(() => formatPeriod(NaN)).toThrowError(
      new Error('Invalid period format'),
    );
  });

  it('debería lanzar un error "Invalid trimester" para un trimestre no válido', () => {
    expect(() => formatPeriod(1234)).toThrowError(
      new Error('Invalid trimester'),
    );
    expect(() => formatPeriod(1250)).toThrowError(
      new Error('Invalid trimester'),
    );
    expect(() => formatPeriod(1265)).toThrowError(
      new Error('Invalid trimester'),
    );
  });
});
