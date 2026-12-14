import { z } from "zod";

export const updateServiceSchema = z.object({
	name: z.string().min(2, "Nome deve ter ao menos 2 caracteres").optional(),
	description: z.string().optional(),
	price: z.number().positive("Preço deve ser positivo").optional(),
	durationMinutes: z
		.number()
		.int("Duração deve ser um número inteiro")
		.min(1, "Duração mínima é 1 minuto")
		.optional(),
	requiresConsultation: z.boolean().optional(),
});

export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
