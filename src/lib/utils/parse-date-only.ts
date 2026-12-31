const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})/;

/**
 * Reads a "yyyy-MM-dd" value as a local calendar day.
 * `new Date("yyyy-MM-dd")` is parsed as UTC midnight, which shows the previous day in UTC-3.
 */
export function parseDateOnly(value: string): Date {
	const match = DATE_ONLY.exec(value);
	if (!match) return new Date(value);
	const [, year, month, day] = match;
	return new Date(Number(year), Number(month) - 1, Number(day));
}
