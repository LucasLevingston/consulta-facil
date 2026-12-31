import type Cookies from "js-cookie";
import { sessionCookieDays } from "./session-cookie-days";

/** Attributes for the session cookies: they keep an expiry, are Secure on https and SameSite=Lax. */
export function sessionCookieOptions(
	expiresInMs?: number | null,
): Cookies.CookieAttributes {
	return {
		expires: sessionCookieDays(expiresInMs),
		secure:
			typeof window !== "undefined" && window.location.protocol === "https:",
		sameSite: "Lax",
	};
}
