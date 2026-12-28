export type SubscriptionStatus = "PENDING" | "ACTIVE" | "CANCELLED" | "EXPIRED";

export interface SubscriptionResponse {
	id: string;
	/** Slug do plano (ex.: "pro"), não o id ("plan-pro"). */
	planId: string;
	status: SubscriptionStatus;
	expiresAt: string | null;
	cancelAtPeriodEnd?: boolean;
	createdAt: string;
}
