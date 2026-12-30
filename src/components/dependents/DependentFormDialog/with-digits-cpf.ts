import type { CreateDependentInput } from "@/lib/schemas/dependent/create-dependent.schema";

/** The form accepts "000.000.000-00" but the API stores the CPF as sent: send only the digits. */
export function withDigitsCpf(
	data: CreateDependentInput,
): CreateDependentInput {
	return { ...data, cpf: data.cpf ? data.cpf.replace(/\D/g, "") : data.cpf };
}
