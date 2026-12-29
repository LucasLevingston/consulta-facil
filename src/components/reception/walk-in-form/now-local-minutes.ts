/** Local date and time to the minute, the format datetime-local inputs use. */
export function nowLocalMinutes(): string {
	const d = new Date();
	d.setSeconds(0, 0);
	return new Date(d.getTime() - d.getTimezoneOffset() * 60_000)
		.toISOString()
		.slice(0, 16);
}
