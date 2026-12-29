import { exchangeRefreshToken } from "./exchange-refresh-token";

let pending: Promise<string> | null = null;

/**
 * Renews the session. Requests that fail together share one refresh call, because the
 * API rotates the refresh token and a second use of the old one would be rejected.
 */
export function renewSession(): Promise<string> {
	pending ??= exchangeRefreshToken().finally(() => {
		pending = null;
	});
	return pending;
}
