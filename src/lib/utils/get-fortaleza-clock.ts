/** Current calendar day (yyyy-MM-dd) and minutes since midnight in America/Fortaleza, the timezone the API uses. */
export function getFortalezaClock(now: Date = new Date()): {
	ymd: string;
	minutes: number;
} {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "America/Fortaleza",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23",
	}).formatToParts(now);
	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
	return {
		ymd: `${get("year")}-${get("month")}-${get("day")}`,
		minutes: Number(get("hour")) * 60 + Number(get("minute")),
	};
}
