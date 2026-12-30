import { api } from "@/config/api";
import { getStoredRefreshToken } from "@/lib/utils/token-storage";

/**
 * Tells the API to blacklist this JWT and revoke the refresh token of this session. The header is
 * explicit because the token is cleared before axios' request interceptor would read it. The
 * refresh token is read before the first await, while it is still stored. A failure must not
 * block the local sign-out.
 */
export async function revokeSession(token: string): Promise<void> {
	const refreshToken = getStoredRefreshToken();
	try {
		await api.post("/auth/logout", refreshToken ? { refreshToken } : null, {
			headers: { Authorization: `Bearer ${token}` },
		});
	} catch {
		// Offline or expired token: the session is cleared locally anyway.
	}
}
