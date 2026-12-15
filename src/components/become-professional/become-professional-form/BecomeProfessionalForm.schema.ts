import { z } from "zod";
import {
	professionalTypeSchema,
	specialtySchema,
} from "@/features/professionals";

export const becomeProfessionalSchema = z.object({
	profession: professionalTypeSchema,
	specialty: specialtySchema,
	licenseNumber: z
		.string()
		.min(5, "Número de registro deve ter pelo menos 5 caracteres")
		.max(50, "Número de registro muito longo")
		.regex(
			/^[A-Za-z]+\/[A-Z]{2}\s\d+$/,
			"Formato inválido. Use o padrão: CONSELHO/UF 123456 (ex: CRM/SP 123456)",
		),
});

export type BecomeProfessionalValues = z.infer<typeof becomeProfessionalSchema>;
