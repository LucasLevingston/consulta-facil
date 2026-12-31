import type { Breakdown } from "@/lib/schemas/analytics/analytics.schema";

export function translateBreakdown(
	items: Breakdown[],
	map: Record<string, string>,
): Breakdown[] {
	return items.map((item) => ({
		...item,
		label: map[item.label] ?? item.label,
	}));
}

export const BILLING_STATUS_LABELS: Record<string, string> = {
	PAID: "Pago",
	PENDING: "Pendente",
	FAILED: "Falhou",
	CANCELED: "Cancelado",
	REFUNDED: "Reembolsado",
};

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
	MERCADOPAGO: "MercadoPago",
	PIX: "Pix",
	CREDIT_CARD: "Cartão de crédito",
	DEBIT_CARD: "Cartão de débito",
	CASH: "Dinheiro",
};

export const PAYMENT_TYPE_LABELS: Record<string, string> = {
	CONSULTATION: "Consulta",
	PROCEDURE: "Procedimento",
	EXAM: "Exame",
	SUBSCRIPTION: "Assinatura",
};

export const SUBSCRIPTION_STATUS_LABELS: Record<string, string> = {
	ACTIVE: "Ativo",
	PENDING: "Pendente",
	CANCELLED: "Cancelado",
	EXPIRED: "Expirado",
};

/** Keyed by the live plan slug, which is what subscriptions group by. */
export const SUBSCRIPTION_PLAN_LABELS: Record<string, string> = {
	free: "Gratuito",
	starter: "Starter",
	pro: "Pro",
	clinic: "Clínica",
};

export const APPOINTMENT_STATUS_LABELS: Record<string, string> = {
	PENDING: "Pendente",
	CONFIRMED: "Confirmada",
	CHECKED_IN: "Check-in",
	IN_PROGRESS: "Em atendimento",
	CANCELED: "Cancelada",
	COMPLETED: "Concluída",
};

export const APPOINTMENT_MODALITY_LABELS: Record<string, string> = {
	IN_PERSON: "Presencial",
	ONLINE: "Online",
};

export const REFERRAL_STATUS_LABELS: Record<string, string> = {
	PENDING: "Pendente",
	APPROVED: "Aprovado",
	REJECTED: "Rejeitado",
	EXPIRED: "Expirado",
};
