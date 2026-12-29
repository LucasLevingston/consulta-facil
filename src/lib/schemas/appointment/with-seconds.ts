/** datetime-local gives minutes only; the API expects a full LocalDateTime. */
export function withSeconds(value: string): string {
	return value.length === 16 ? `${value}:00` : value;
}
