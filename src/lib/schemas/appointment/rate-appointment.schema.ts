import { z } from "zod";

export const rateAppointmentSchema = z.object({
	stars: z
		.number()
		.int("Informe um número inteiro")
		.min(1, "Avaliação mínima é 1 estrela")
		.max(5, "Avaliação máxima é 5 estrelas"),
	comment: z
		.string()
		.max(500, "Comentário deve ter no máximo 500 caracteres")
		.optional(),
});

export type RateAppointmentInput = z.infer<typeof rateAppointmentSchema>;
