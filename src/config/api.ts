import axios, { type InternalAxiosRequestConfig } from "axios";
import Cookies from "js-cookie";
import { env } from "@/env";
import { getStoredRefreshToken } from "@/lib/utils/get-stored-refresh-token";
import { resetAuthState } from "@/lib/utils/reset-auth-state";
import { recoverSession } from "./recover-session";

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export const api = axios.create({
	baseURL: env.NEXT_PUBLIC_API_URL || "/api",
});

api.interceptors.request.use(
	(config) => {
		const token =
			typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	},
);

function clearSession(): void {
	localStorage.removeItem("authToken");
	localStorage.removeItem("refreshToken");
	Cookies.remove("auth_token");
	Cookies.remove("token");
	delete api.defaults.headers.common.Authorization;
	resetAuthState();
}

api.interceptors.response.use(
	(response) => response,
	async (error) => {
		const original = error.config as RetryableConfig | undefined;
		const unauthorized = error.response?.status === 401;
		if (typeof window !== "undefined" && unauthorized) {
			// One renewal and one retry per request; /auth/* calls never renew.
			if (original && !original._retry && !original.url?.includes("/auth/")) {
				original._retry = true;
				const token = await recoverSession(
					getStoredRefreshToken(),
					clearSession,
				);
				if (token) {
					original.headers.Authorization = `Bearer ${token}`;
					return api.request(original);
				}
				return Promise.reject(error);
			}
			clearSession();
		}
		// Do NOT use window.location.href here — it aborts in-flight RSC fetches
		// and causes "Failed to fetch RSC payload" errors in Next.js App Router.
		return Promise.reject(error);
	},
);
