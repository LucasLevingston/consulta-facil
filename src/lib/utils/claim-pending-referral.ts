import { referralApi } from "@/lib/api/billing/referral.api";
import { clearPendingReferral } from "./clear-pending-referral";
import { getPendingReferral } from "./get-pending-referral";

// Registers the stored referral code once the user is authenticated. Runs
// after signup/login and never throws: a failed claim must not block access.
export async function claimPendingReferral(): Promise<void> {
	const code = getPendingReferral();
	if (!code) return;

	// Clear first so the code is sent once, even if the request fails.
	clearPendingReferral();
	try {
		await referralApi.register(code);
	} catch {
		// Invalid, already used or offline: the user keeps their account.
	}
}
