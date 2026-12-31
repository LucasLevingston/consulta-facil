import { renewSession } from "@/config/renew-session";
import { isTokenExpired } from "@/lib/utils/is-token-expired";
import { getStoredToken } from "@/lib/utils/token-storage";

/** The token to connect with: the stored one while it is valid, otherwise a renewed one. */
export async function resolveStompToken(fallback: string): Promise<string> {
	const stored = getStoredToken() ?? fallback;
	if (!isTokenExpired(stored)) return stored;
	try {
		return await renewSession();
	} catch {
		// The socket is still tried with the stored token: the server answers with an ERROR frame if it is refused.
		return stored;
	}
}
