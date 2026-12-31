import { POST_LOGIN_REDIRECT_KEY } from "@/constants/post-login-redirect";
import { DEFAULT_LOGIN_REDIRECT } from "@/constants/routes";
import { getSafeRedirect } from "./get-safe-redirect";

/** Reads and clears the saved return path; anything unsafe falls back to the dashboard. */
export function takePostLoginRedirect(): string {
	if (typeof window === "undefined") return DEFAULT_LOGIN_REDIRECT;
	const saved = window.sessionStorage.getItem(POST_LOGIN_REDIRECT_KEY);
	window.sessionStorage.removeItem(POST_LOGIN_REDIRECT_KEY);
	return getSafeRedirect(saved, DEFAULT_LOGIN_REDIRECT);
}
