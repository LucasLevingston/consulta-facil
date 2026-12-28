/** Monthly plan as published by the API (GET /subscriptions/plans, no login needed). */
export interface PublicPlan {
	name: string;
	tier: string;
	monthlyPrice: number;
	features: string[];
}
