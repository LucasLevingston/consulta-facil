import { z } from "zod";

export const couponResponseSchema = z.object({
	id: z.string(),
	code: z.string(),
	description: z.string().nullable().optional(),
	type: z.enum(["PERCENT", "FIXED"]),
	value: z.number(),
	maxUses: z.number().nullable().optional(),
	currentUses: z.number(),
	maxUsesPerUser: z.number(),
	startsAt: z.string().nullable().optional(),
	expiresAt: z.string().nullable().optional(),
	applicablePlanIds: z.string().nullable().optional(),
	sellerId: z.string().nullable().optional(),
	status: z.enum(["ACTIVE", "INACTIVE", "EXPIRED"]),
	createdBy: z.string().nullable().optional(),
	createdAt: z.string().nullable().optional(),
});
export type CouponResponse = z.infer<typeof couponResponseSchema>;

export const createCouponSchema = z.object({
	code: z
		.string()
		.min(2, "Código deve ter pelo menos 2 caracteres")
		.max(50, "Código deve ter no máximo 50 caracteres"),
	description: z.string().optional(),
	type: z.enum(["PERCENT", "FIXED"], { error: "Selecione o tipo de desconto" }),
	value: z.number().min(0.01, "Valor mínimo é 0,01"),
	maxUses: z
		.number()
		.int("Informe um número inteiro")
		.min(1, "Mínimo de 1 uso")
		.optional(),
	maxUsesPerUser: z
		.number()
		.int("Informe um número inteiro")
		.min(1, "Mínimo de 1 uso por usuário")
		.optional(),
	expiresAt: z.string().optional(),
});
export type CreateCouponData = z.infer<typeof createCouponSchema>;

export const updateCouponSchema = z.object({
	description: z.string().optional(),
	status: z
		.enum(["ACTIVE", "INACTIVE", "EXPIRED"], {
			error: "Selecione um status válido",
		})
		.optional(),
	expiresAt: z.string().optional(),
	maxUses: z
		.number()
		.int("Informe um número inteiro")
		.min(1, "Mínimo de 1 uso")
		.optional(),
});
export type UpdateCouponData = z.infer<typeof updateCouponSchema>;

// Payload da API: expiresAt null limpa a data de expiração.
export type UpdateCouponPayload = Omit<UpdateCouponData, "expiresAt"> & {
	expiresAt?: string | null;
};

export const couponValidationResultSchema = z.object({
	valid: z.boolean(),
	discountAmount: z.number(),
	finalAmount: z.number(),
	message: z.string(),
	couponCode: z.string().optional(),
});
export type CouponValidationResult = z.infer<
	typeof couponValidationResultSchema
>;

export const couponUsageResponseSchema = z.object({
	id: z.string(),
	couponId: z.string(),
	couponCode: z.string().nullable().optional(),
	userId: z.string(),
	paymentId: z.string().nullable().optional(),
	discountAmount: z.number(),
	usedAt: z.string(),
});
export type CouponUsageResponse = z.infer<typeof couponUsageResponseSchema>;
