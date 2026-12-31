import { z } from "zod";
import { DAYS_OF_WEEK } from "./days-of-week.schema";

const timeRegex = /^\d{2}:\d{2}$/;

export const professionalScheduleItemSchema = z.object({
	dayOfWeek: z.enum(DAYS_OF_WEEK, {
		error: "Selecione um dia da semana válido",
	}),
	startTime: z.string().regex(timeRegex, "Formato HH:MM"),
	endTime: z.string().regex(timeRegex, "Formato HH:MM"),
	consultationDurationMinutes: z
		.number()
		.min(5, "Duração mínima é de 5 minutos")
		.max(480, "Duração máxima é de 480 minutos"),
	breakBetweenConsultationsMinutes: z
		.number()
		.min(0, "Intervalo não pode ser negativo")
		.max(120, "Intervalo máximo é de 120 minutos"),
	isActive: z.boolean(),
});

export type ProfessionalScheduleItem = z.infer<
	typeof professionalScheduleItemSchema
>;
