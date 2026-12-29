import { z } from "zod";

export const prescriptionResponseSchema = z.object({
	id: z.string(),
	appointmentId: z.string().nullable(),
	professionalName: z.string().nullable(),
	patientName: z.string().nullable(),
	medications: z.string(),
	instructions: z.string().nullable(),
	validUntil: z.string().nullable(),
	pdfUrl: z.string().nullable(),
	createdAt: z.string(),
});

export type PrescriptionResponse = z.infer<typeof prescriptionResponseSchema>;
