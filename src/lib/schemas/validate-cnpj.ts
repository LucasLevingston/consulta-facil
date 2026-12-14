export function validateCNPJ(cnpj: string): boolean {
	const digits = cnpj.replace(/\D/g, "");
	if (digits.length !== 14 || /^(\d)\1+$/.test(digits)) return false;
	const calcDigit = (d: string, weights: number[]): number => {
		const sum = weights.reduce(
			(acc, w, i) => acc + Number.parseInt(d[i], 10) * w,
			0,
		);
		const rem = sum % 11;
		return rem < 2 ? 0 : 11 - rem;
	};
	const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
	const w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
	if (calcDigit(digits, w1) !== Number.parseInt(digits[12], 10)) return false;
	if (calcDigit(digits, w2) !== Number.parseInt(digits[13], 10)) return false;
	return true;
}
