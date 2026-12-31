import { z } from "zod";

export const rescheduleAppointmentSchema = z.object({
	scheduledAt: z
		.date("Informe uma data válida")
		.refine(
			(date) => date >= new Date(new Date().setHours(0, 0, 0, 0)),
			"Data da consulta não pode ser no passado",
		),
	reason: z
		.string()
		.max(500, "Motivo deve ter no máximo 500 caracteres")
		.optional(),
});

export type RescheduleAppointmentInput = z.infer<
	typeof rescheduleAppointmentSchema
>;
