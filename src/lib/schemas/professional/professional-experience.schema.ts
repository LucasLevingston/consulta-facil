import { z } from "zod";

export const professionalExperienceSchema = z.object({
	position: z.string().min(1, "Cargo obrigatório"),
	institution: z.string().min(1, "Instituição obrigatória"),
	startYear: z.number().min(1900, "Ano inválido"),
	endYear: z.number().min(1900, "Ano inválido").nullable().optional(),
	description: z
		.string()
		.max(500, "Descrição deve ter no máximo 500 caracteres")
		.nullable()
		.optional(),
});

export type ProfessionalExperienceInput = z.infer<
	typeof professionalExperienceSchema
>;
