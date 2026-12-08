// Dates follow the résumé format (MM/YYYY), which reads the same in both languages.
export function formatMonthYear(yearMonth) {
  const [year, month] = yearMonth.split('-');
  return `${month}/${year}`;
}

export function formatMonthPeriod(start, end, presentLabel) {
  return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : presentLabel}`;
}

export function formatYearPeriod(startYear, endYear, presentLabel) {
  if (!startYear) return null;
  if (!endYear) return `${startYear} – ${presentLabel}`;
  return startYear === endYear ? `${startYear}` : `${startYear} – ${endYear}`;
}
