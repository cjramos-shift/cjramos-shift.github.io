import { describe, expect, it } from 'vitest';
import { formatMonthPeriod, formatMonthYear, formatYearPeriod } from './formatPeriod.js';

describe('period formatting', () => {
  it('formats a month as MM/YYYY', () => {
    expect(formatMonthYear('2025-07')).toBe('07/2025');
  });

  it('formats month periods, with an open end for the current job', () => {
    expect(formatMonthPeriod('2021-07', '2025-01', 'atual')).toBe('07/2021 – 01/2025');
    expect(formatMonthPeriod('2025-07', null, 'present')).toBe('07/2025 – present');
  });

  it('formats year periods', () => {
    expect(formatYearPeriod(2024, 2025, 'atual')).toBe('2024 – 2025');
    expect(formatYearPeriod(2026, 2026, 'atual')).toBe('2026');
    expect(formatYearPeriod(2026, null, 'atual')).toBe('2026 – atual');
    expect(formatYearPeriod(null, null, 'atual')).toBeNull();
  });
});
