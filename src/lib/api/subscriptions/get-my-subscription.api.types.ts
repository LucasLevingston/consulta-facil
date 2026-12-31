export type SubscriptionStatus = "PENDING" | "ACTIVE" | "CANCELLED" | "EXPIRED";

export interface SubscriptionResponse {
	id: string;
	/** Slug do plano (ex.: "pro"), não o id ("plan-pro"). */
	planId: string;
	status: SubscriptionStatus;
	expiresAt: string | null;
	/** Days left in the free trial; null when there is no trial. */
	trialDaysRemaining?: number | null;
	cancelAtPeriodEnd?: boolean;
	createdAt: string;
}
