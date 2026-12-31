import { POST_LOGIN_REDIRECT_KEY } from "@/constants/post-login-redirect";
import { DEFAULT_LOGIN_REDIRECT } from "@/constants/routes";
import { getSafeRedirect } from "./get-safe-redirect";

/** Keeps the page to return to across the Google round trip, which drops the query string. */
export function savePostLoginRedirect(redirect: string | null): void {
	if (typeof window === "undefined") return;
	const target = getSafeRedirect(redirect, DEFAULT_LOGIN_REDIRECT);
	window.sessionStorage.setItem(POST_LOGIN_REDIRECT_KEY, target);
}
