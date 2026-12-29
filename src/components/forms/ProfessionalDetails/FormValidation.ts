import { z } from "zod";

// Só o que a API grava (CreateProfessionalDTO); os demais dados têm formulários próprios.
export const ProfessionalFormValidation = z.object({
	profession: z.string().min(1, "Profissão é obrigatória."),
	specialty: z.string().min(1, "Especialidade é obrigatório."),
	licenseNumber: z
		.string()
		.min(5, "Número de licença deve ter pelo menos 5 caracteres.")
		.max(50, "Número de licença deve ter no máximo 50 caracteres."),
});
