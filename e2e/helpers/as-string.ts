/** Narrows an unknown value to string, returning empty string as fallback. */
export function asString(value: unknown): string {
	return typeof value === "string" ? value : "";
}
