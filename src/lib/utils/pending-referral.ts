const PENDING_REFERRAL_KEY = "pendingReferralCode";

export function savePendingReferral(code: string): void {
	if (typeof window === "undefined") return;
	const trimmed = code.trim();
	if (!trimmed) return;
	try {
		localStorage.setItem(PENDING_REFERRAL_KEY, trimmed);
	} catch {
		// Storage can be unavailable (private mode, quota); signup must go on.
	}
}

export function getPendingReferral(): string | null {
	if (typeof window === "undefined") return null;
	try {
		return localStorage.getItem(PENDING_REFERRAL_KEY);
	} catch {
		return null;
	}
}

export function clearPendingReferral(): void {
	if (typeof window === "undefined") return;
	try {
		localStorage.removeItem(PENDING_REFERRAL_KEY);
	} catch {
		// Nothing to clear if storage is unavailable.
	}
}
