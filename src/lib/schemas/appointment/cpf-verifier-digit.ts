/** Check digit for the first `length` digits of a CPF (9 for the first, 10 for the second). */
export function verifierDigit(digits: string, length: number): number {
	let sum = 0;
	for (let i = 0; i < length; i++) {
		sum += Number(digits[i]) * (length + 1 - i);
	}
	const rest = (sum * 10) % 11;
	return rest === 10 ? 0 : rest;
}
