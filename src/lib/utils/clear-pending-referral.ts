import { PENDING_REFERRAL_KEY } from "@/constants/pending-referral";

export function clearPendingReferral(): void {
	if (typeof window === "undefined") return;
	try {
		localStorage.removeItem(PENDING_REFERRAL_KEY);
	} catch {
		// Nothing to clear if storage is unavailable.
	}
}
