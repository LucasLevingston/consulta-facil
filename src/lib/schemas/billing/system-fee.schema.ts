import { z } from "zod";

export const updateSystemFeeSchema = z.object({
	fixedFee: z.number().min(0, "Taxa fixa não pode ser negativa").optional(),
	percentageFee: z
		.number()
		.min(0, "Percentual não pode ser negativo")
		.max(1, "Percentual deve estar entre 0% e 100%")
		.optional(),
	active: z.boolean().optional(),
});

export type UpdateSystemFeeValues = z.infer<typeof updateSystemFeeSchema>;

export interface SystemFeeResponse {
	id: string;
	paymentType: string;
	fixedFee: number;
	percentageFee: number;
	active: boolean;
	updatedAt: string;
}
