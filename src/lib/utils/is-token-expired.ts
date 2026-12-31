// Renew a little before the real expiry so the token is still valid when the server checks it.
const EXPIRY_MARGIN_MS = 30_000;

/** True when the JWT expires within the margin, has no exp claim, or cannot be read. */
export function isTokenExpired(token: string, now = Date.now()): boolean {
	try {
		const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
		const payload = JSON.parse(atob(base64));
		return (
			typeof payload.exp !== "number" ||
			payload.exp * 1000 - EXPIRY_MARGIN_MS <= now
		);
	} catch {
		return true;
	}
}
