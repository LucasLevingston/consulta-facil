const PT_BR_GROUPED = /^\d{1,3}(\.\d{3})+(,\d+)?$/;

/** Reads a pt-BR amount ("1.500", "1.500,50", "12,5"); returns NaN when it is not a number. */
export function parseBrlAmount(raw: string): number {
	const text = raw.trim();
	const normalized = PT_BR_GROUPED.test(text)
		? text.replace(/\./g, "").replace(",", ".")
		: text.replace(",", ".");
	return normalized === "" ? Number.NaN : Number(normalized);
}
