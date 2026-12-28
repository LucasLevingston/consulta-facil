import { api } from "@/config/api";
import type { PublicPlan } from "./public-plans.api.types";

export type { PublicPlan } from "./public-plans.api.types";

export async function getPublicPlans(): Promise<PublicPlan[]> {
	const response = await api.get<PublicPlan[]>("/subscriptions/plans");
	return response.data;
}
