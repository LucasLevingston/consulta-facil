import { z } from "zod";
import { bloodTypeSchema } from "./medical-record.schema";

export const patientProfileSchema = z.object({
	id: z.string().optional(),
	userId: z.string().optional(),
	name: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	phone: z.string().nullable().optional(),
	cpf: z.string().nullable().optional(),
	birthDate: z.string().nullable().optional(),
	gender: z.enum(["MALE", "FEMALE", "OTHER"]).nullable().optional(),
	imageUrl: z.string().nullable().optional(),
	occupation: z.string().nullable().optional(),
	address: z.string().nullable().optional(),
	emergencyContactName: z.string().nullable().optional(),
	emergencyContactNumber: z.string().nullable().optional(),
	allergies: z.string().nullable().optional(),
	currentMedication: z.string().nullable().optional(),
	familyMedicalHistory: z.string().nullable().optional(),
	pastMedicalHistory: z.string().nullable().optional(),
	privacyConsent: z.boolean().nullable().optional(),
	treatmentConsent: z.boolean().nullable().optional(),
	disclosureConsent: z.boolean().nullable().optional(),
	bloodType: bloodTypeSchema.nullable().optional(),
	height: z.number().nullable().optional(),
	weight: z.number().nullable().optional(),
	createdAt: z.string().nullable().optional(),
	updatedAt: z.string().nullable().optional(),
});

export type PatientProfile = z.infer<typeof patientProfileSchema>;
