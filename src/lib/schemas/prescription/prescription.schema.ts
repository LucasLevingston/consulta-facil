import { z } from "zod";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const prescriptionSchema = z.object({
	medications: z.string().trim().min(1, "Informe ao menos um medicamento."),
	instructions: z.string().optional(),
	validUntil: z
		.string()
		.regex(ISO_DATE, "Use a data no formato AAAA-MM-DD.")
		.or(z.literal("")),
});

export type PrescriptionInput = z.infer<typeof prescriptionSchema>;
