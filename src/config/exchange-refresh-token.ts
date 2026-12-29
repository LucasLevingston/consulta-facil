import axios from "axios";
import Cookies from "js-cookie";
import { env } from "@/env";
import { getStoredRefreshToken } from "@/lib/utils/get-stored-refresh-token";
import { setStoredRefreshToken } from "@/lib/utils/set-stored-refresh-token";

interface RotatedTokens {
	token: string;
	refreshToken: string;
}

/**
 * Calls POST /auth/refresh with plain axios (no interceptors, so no recursion) and stores
 * the rotated pair. The API revokes the old refresh token, so each one is used only once.
 */
export async function exchangeRefreshToken(): Promise<string> {
	const refreshToken = getStoredRefreshToken();
	if (!refreshToken) throw new Error("Sem refresh token");

	const baseURL = env.NEXT_PUBLIC_API_URL || "/api";
	const { data } = await axios.post<RotatedTokens>(`${baseURL}/auth/refresh`, {
		refreshToken,
	});

	localStorage.setItem("authToken", data.token);
	Cookies.set("token", data.token);
	Cookies.set("auth_token", data.token, { expires: 1 });
	setStoredRefreshToken(data.refreshToken);
	return data.token;
}
