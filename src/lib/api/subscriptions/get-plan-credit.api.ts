import { api } from "@/config/api";
import type { PlanCredit } from "./get-plan-credit.api.types";

export type { PlanCredit } from "./get-plan-credit.api.types";

export async function getPlanCreditApi(
	planId: string,
	couponCode?: string,
): Promise<PlanCredit | null> {
	const response = await api.get<PlanCredit | null>("/subscriptions/credit", {
		params: couponCode ? { planId, couponCode } : { planId },
	});
	if (response.status === 204 || !response.data) return null;
	return response.data;
}
