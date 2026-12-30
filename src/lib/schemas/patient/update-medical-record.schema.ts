import { z } from "zod";

import { bloodTypeSchema } from "./medical-record.schema";

export const updateMedicalRecordSchema = z.object({
	allergies: z.string().nullable().optional(),
	currentMedication: z.string().nullable().optional(),
	familyMedicalHistory: z.string().nullable().optional(),
	pastMedicalHistory: z.string().nullable().optional(),
	privacyConsent: z.boolean().optional(),
	treatmentConsent: z.boolean().optional(),
	disclosureConsent: z.boolean().optional(),
	bloodType: bloodTypeSchema.nullable().optional(),
	height: z
		.number({ message: "Altura deve ser um número" })
		.min(0.5, "Altura deve ser de pelo menos 0,5 m")
		.max(2.7, "Altura deve ser de no máximo 2,7 m")
		.nullable()
		.optional(),
	weight: z
		.number({ message: "Peso deve ser um número" })
		.min(1, "Peso deve ser de pelo menos 1 kg")
		.max(500, "Peso deve ser de no máximo 500 kg")
		.nullable()
		.optional(),
});

export type UpdateMedicalRecordInput = z.infer<
	typeof updateMedicalRecordSchema
>;
