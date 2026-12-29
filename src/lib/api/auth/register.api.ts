import { api } from "@/config/api";
import { TERMS_VERSION } from "@/constants/terms";
import type { RegisterInput } from "@/lib/schemas/auth/register.schema";
import type { UserResponse } from "@/lib/schemas/auth/user-response.schema";

export async function registerApi(data: RegisterInput): Promise<UserResponse> {
	const { cpf, ...withoutCpf } = data;
	const response = await api.post<UserResponse>("/auth/register", {
		...(cpf ? data : withoutCpf),
		acceptedTermsVersion: TERMS_VERSION,
	});
	return response.data;
}
