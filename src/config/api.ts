import axios from "axios";
import Cookies from "js-cookie";
import { env } from "@/env";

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

api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (typeof window !== "undefined" && error.response?.status === 401) {
			localStorage.removeItem("authToken");
			Cookies.remove("auth_token");
			Cookies.remove("token");
			// Hard redirect: credentials are gone, the session is invalid.
			// A full page load is acceptable here because all in-flight
			// requests have already failed with 401.
			window.location.href = "/auth/login";
		}
		return Promise.reject(error);
	},
);
