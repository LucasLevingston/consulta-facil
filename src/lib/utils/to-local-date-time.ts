import { format } from "date-fns";

/** Local date-time without offset, e.g. "2026-12-28T14:30:00" (the API expects local time, no Z). */
export function toLocalDateTime(date: Date): string {
	return format(date, "yyyy-MM-dd'T'HH:mm:ss");
}
