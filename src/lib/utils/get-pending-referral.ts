import { PENDING_REFERRAL_KEY } from "@/constants/pending-referral";

export function getPendingReferral(): string | null {
	if (typeof window === "undefined") return null;
	try {
		return localStorage.getItem(PENDING_REFERRAL_KEY);
	} catch {
		return null;
	}
}
