import { z } from "zod";

export const patientVaccineSchema = z.object({
	id: z.string().optional(),
	vaccineName: z
		.string()
		.min(2, "Nome da vacina deve ter pelo menos 2 caracteres"),
	doseNumber: z
		.string()
		.max(20, "A dose deve ter no máximo 20 caracteres")
		.optional(),
	administeredAt: z.string().optional(),
	notes: z
		.string()
		.max(500, "Observações devem ter no máximo 500 caracteres")
		.optional(),
});

export type PatientVaccineInput = z.infer<typeof patientVaccineSchema>;

export interface PatientVaccineResponse {
	id: string;
	vaccineName: string;
	doseNumber?: string | null;
	administeredAt?: string | null;
	notes?: string | null;
}
