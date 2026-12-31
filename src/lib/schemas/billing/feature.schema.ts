import { z } from "zod";

export const createFeatureSchema = z.object({
	key: z.string().min(2, "Chave é obrigatória"),
	name: z.string().min(2, "Nome é obrigatório"),
	description: z.string().optional(),
});

export const updateFeatureSchema = z.object({
	name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").optional(),
	description: z.string().optional(),
});

export type CreateFeatureValues = z.infer<typeof createFeatureSchema>;
export type UpdateFeatureValues = z.infer<typeof updateFeatureSchema>;

export interface FeatureResponse {
	id: string;
	key: string;
	name: string;
	description: string | null;
	createdAt: string;
}
