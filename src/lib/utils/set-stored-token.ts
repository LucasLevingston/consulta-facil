import Cookies from "js-cookie";
import { api } from "@/config/api";
import { sessionCookieDays } from "./session-cookie-days";
import { setStoredRefreshToken } from "./set-stored-refresh-token";

export function setStoredToken(
	token: string | null,
	expiresInMs?: number | null,
): void {
	if (typeof window === "undefined") return;

	if (token) {
		localStorage.setItem("authToken", token);
		// The middleware reads this cookie, so it must outlive the browser session.
		Cookies.set("token", token, { expires: sessionCookieDays(expiresInMs) });
		api.defaults.headers.common.Authorization = `Bearer ${token}`;
		return;
	}

	localStorage.removeItem("authToken");
	setStoredRefreshToken(null);
	Cookies.remove("token");
	delete api.defaults.headers.common.Authorization;
}
