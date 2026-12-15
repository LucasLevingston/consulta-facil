export function validateCPF(cpf: string): boolean {
	const digits = cpf.replace(/\D/g, "");
	if (digits.length !== 11 || /^(\d)\1+$/.test(digits)) return false;
	let sum = 0;
	for (let i = 0; i < 9; i++) sum += Number.parseInt(digits[i], 10) * (10 - i);
	let check = (sum * 10) % 11;
	if (check === 10 || check === 11) check = 0;
	if (check !== Number.parseInt(digits[9], 10)) return false;
	sum = 0;
	for (let i = 0; i < 10; i++) sum += Number.parseInt(digits[i], 10) * (11 - i);
	check = (sum * 10) % 11;
	if (check === 10 || check === 11) check = 0;
	return check === Number.parseInt(digits[10], 10);
}
