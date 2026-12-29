import { api } from "@/config/api";
import type { RegisterInput } from "@/lib/schemas/auth/register.schema";
import type { UserResponse } from "@/lib/schemas/auth/user-response.schema";

export async function registerApi(data: RegisterInput): Promise<UserResponse> {
	// CPF é opcional no formulário, mas a API só aceita 11 dígitos ou o campo ausente.
	const { cpf, ...withoutCpf } = data;
	const response = await api.post<UserResponse>(
		"/auth/register",
		cpf ? data : withoutCpf,
	);
	return response.data;
}
