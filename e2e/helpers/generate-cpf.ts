/**
 * Generates a valid-looking 11-digit CPF string for test data only.
 * Not a real CPF — passes format checks but not check-digit validation.
 */
export function generateCpf(): string {
	const digits = Array.from({ length: 11 }, () =>
		Math.floor(Math.random() * 10),
	);
	return digits.join("");
}
