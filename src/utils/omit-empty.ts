/** Drops empty fields from a form payload, so saving never erases stored data. */
export function omitEmpty<T extends Record<string, unknown>>(
	values: T,
): Partial<T> {
	return Object.fromEntries(
		Object.entries(values).filter(
			([, value]) =>
				value !== null &&
				value !== undefined &&
				!(typeof value === "string" && value.trim() === ""),
		),
	) as Partial<T>;
}
