/** Count of ratings for one star value; 0 when the API omits the distribution or the key. */
export function getStarCount(
	distribution: Record<string, number> | null | undefined,
	star: number,
): number {
	return distribution?.[String(star)] ?? 0;
}
