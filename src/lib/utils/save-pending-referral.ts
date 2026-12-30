import { PENDING_REFERRAL_KEY } from "@/constants/pending-referral";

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
