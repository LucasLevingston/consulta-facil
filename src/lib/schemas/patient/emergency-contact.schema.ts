import { z } from "zod";

export { RELATIONSHIP_LABELS } from "./constants";

export const emergencyContactRelationshipSchema = z.enum(
	["MOTHER", "FATHER", "SPOUSE", "SIBLING", "CHILD", "FRIEND", "OTHER"],
	{ error: "Selecione um parentesco válido" },
);

export const emergencyContactSchema = z.object({
	id: z.string().optional(),
	name: z
		.string()
		.min(2, "Nome deve ter pelo menos 2 caracteres")
		.max(150, "Nome deve ter no máximo 150 caracteres"),
	phone: z
		.string()
		.min(10, "Telefone inválido")
		.max(20, "Telefone deve ter no máximo 20 caracteres"),
	email: z.string().email("E-mail inválido").optional().or(z.literal("")),
	relationship: emergencyContactRelationshipSchema.optional(),
});

export type EmergencyContactInput = z.infer<typeof emergencyContactSchema>;
