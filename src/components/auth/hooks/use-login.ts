"use client";

import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { authRepository } from "@/features/auth";
import type { LoginInput } from "@/lib/schemas/auth/login.schema";
import { sessionCookieDays } from "@/lib/utils/session-cookie-days";
import { setStoredRefreshToken } from "@/lib/utils/set-stored-refresh-token";
import { useAuthStore } from "@/store/auth.store";

export function useLogin() {
	const setAuth = useAuthStore((s) => s.setAuth);
	return useMutation({
		mutationFn: (data: LoginInput) => authRepository.login(data),
		onSuccess: (data) => {
			setAuth(data.token, data.expiresIn);
			setStoredRefreshToken(data.refreshToken ?? null);
			Cookies.set("auth_token", data.token, {
				expires: sessionCookieDays(data.expiresIn),
			});
		},
	});
}
