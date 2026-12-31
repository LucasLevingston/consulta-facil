import { z } from "zod";
import { validateCPF } from "../validate-cpf";

export const createDependentSchema = z.object({
	name: z.string().min(2, "Nome obrigatório"),
	cpf: z
		.string()
		.refine(
			(val) => val === "" || validateCPF(val.replace(/\D/g, "")),
			"CPF inválido",
		)
		.optional()
		.or(z.literal("")),
	birthDate: z.string().optional(),
	gender: z
		.enum(["MALE", "FEMALE", "OTHER"], { error: "Selecione um gênero válido" })
		.optional(),
	relationship: z.enum(["CHILD", "SPOUSE", "SIBLING", "PARENT", "OTHER"], {
		error: "Selecione o parentesco",
	}),
});

export type CreateDependentInput = z.infer<typeof createDependentSchema>;
