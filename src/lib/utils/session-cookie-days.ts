import {
	DEFAULT_SESSION_EXPIRES_IN_MS,
	MS_PER_DAY,
} from "@/constants/auth-session";

/**
 * Converts the API's expiresIn (milliseconds, from jwt.expiration) into the days js-cookie expects.
 */
export function sessionCookieDays(expiresInMs?: number | null): number {
	return (expiresInMs ?? DEFAULT_SESSION_EXPIRES_IN_MS) / MS_PER_DAY;
}
