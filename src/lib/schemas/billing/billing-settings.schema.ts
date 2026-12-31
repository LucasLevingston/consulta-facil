import { z } from "zod";

export const updateBillingSettingsSchema = z.object({
	defaultCurrency: z
		.string()
		.length(3, "Informe a moeda com 3 letras (ex.: BRL)")
		.optional(),
	defaultGateway: z.string().optional(),
	webhookSecret: z.string().optional(),
	pixExpirationMinutes: z
		.number()
		.int("Informe um número inteiro")
		.positive("Deve ser maior que zero")
		.optional(),
	invoiceExpirationDays: z
		.number()
		.int("Informe um número inteiro")
		.positive("Deve ser maior que zero")
		.optional(),
	defaultTrialDays: z
		.number()
		.int("Informe um número inteiro")
		.min(0, "Não pode ser negativo")
		.optional(),
});

export type UpdateBillingSettingsValues = z.infer<
	typeof updateBillingSettingsSchema
>;

export interface BillingSettingsResponse {
	id: string;
	defaultCurrency: string;
	defaultGateway: string;
	webhookSecret: string | null;
	pixExpirationMinutes: number;
	invoiceExpirationDays: number;
	defaultTrialDays: number;
	updatedAt: string;
}
