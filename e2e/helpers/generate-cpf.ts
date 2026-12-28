/** Generates a CPF with valid check digits, for throwaway test users. */
export function generateCpf(): string {
	const digits = Array.from({ length: 9 }, () =>
		Math.floor(Math.random() * 10),
	);
	for (const size of [9, 10]) {
		const sum = digits.reduce((acc, d, i) => acc + d * (size + 1 - i), 0);
		const rest = (sum * 10) % 11;
		digits.push(rest === 10 ? 0 : rest);
	}
	return digits.join("");
}
