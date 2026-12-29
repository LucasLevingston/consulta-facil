import { api } from "@/config/api";

/** Crédito que a troca de plano gera: valor em reais, dias e data da primeira cobrança. */
export interface PlanCredit {
	creditValue: number;
	creditDays: number;
	firstChargeAt: string;
}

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
