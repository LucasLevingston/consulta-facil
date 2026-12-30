const TITLES = new Set(["dr", "dra", "sr", "sra"]);

export function getFirstName(name: string | null | undefined): string {
	const tokens = (name ?? "").trim().split(/\s+/).filter(Boolean);
	const first = tokens.find(
		(token) => !TITLES.has(token.replace(/\.$/, "").toLowerCase()),
	);
	return first ?? "";
}
