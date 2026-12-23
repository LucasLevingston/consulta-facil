import { api } from "@/config/api";
import type { LoginInput } from "@/lib/schemas/auth/login.schema";
import type { LoginResponse } from "@/lib/schemas/auth/login-response.schema";

export async function loginApi(data: LoginInput): Promise<LoginResponse> {
	const response = await api.post<LoginResponse>("/auth/login", data);
	return response.data;
}
