import { getStoredRefreshToken } from "@/lib/utils/get-stored-refresh-token";
import { renewSession } from "./renew-session";

/**
 * Renews the session after a 401 and returns the access token to retry with, or null.
 * A failed renewal ends the session only while the stored refresh token is still the one that failed.
 * If another tab rotated it meanwhile, that tab has already stored the new access token, so this tab keeps it.
 */
export async function recoverSession(
	failedRefreshToken: string | null,
	endSession: () => void,
): Promise<string | null> {
	try {
		return await renewSession();
	} catch {
		if (getStoredRefreshToken() !== failedRefreshToken) {
			return localStorage.getItem("authToken");
		}
		endSession();
		return null;
	}
}
