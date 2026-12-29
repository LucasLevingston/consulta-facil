/** Accepts a CPF with or without mask and checks both verification digits. */
import { verifierDigit } from "./cpf-verifier-digit";

export function isValidCpf(value: string): boolean {
	const digits = value.replace(/\D/g, "");
	if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
	return (
		verifierDigit(digits, 9) === Number(digits[9]) &&
		verifierDigit(digits, 10) === Number(digits[10])
	);
}
