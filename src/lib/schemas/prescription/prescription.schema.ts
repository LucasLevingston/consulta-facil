import { z } from "zod";
import { getFortalezaClock } from "@/lib/utils/get-fortaleza-clock";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const prescriptionSchema = z.object({
	medications: z.string().trim().min(1, "Informe ao menos um medicamento."),
	instructions: z.string().optional(),
	validUntil: z
		.string()
		.refine(
			(value) => value === "" || ISO_DATE.test(value),
			"Use a data no formato AAAA-MM-DD.",
		)
		.refine(
			(value) =>
				!value || !ISO_DATE.test(value) || value >= getFortalezaClock().ymd,
			"A validade não pode ser anterior à data de emissão (hoje).",
		),
});

export type PrescriptionInput = z.infer<typeof prescriptionSchema>;
