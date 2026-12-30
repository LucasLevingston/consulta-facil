import { api } from "@/config/api";

/**
 * Tells the API to blacklist this JWT and revoke the refresh token of this session. The header is
 * explicit because the token is cleared before axios' request interceptor would read it. A failure
 * must not block the local sign-out.
 */
export async function revokeSession(
	token: string,
	refreshToken?: string | null,
): Promise<void> {
	try {
		await api.post("/auth/logout", refreshToken ? { refreshToken } : null, {
			headers: { Authorization: `Bearer ${token}` },
		});
	} catch {
		// Already expired or offline: the local sign-out still happens.
	}
}
