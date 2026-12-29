import { api } from "@/config/api";
import type { PrescriptionInput } from "@/lib/schemas/prescription/prescription.schema";
import type { PrescriptionResponse } from "@/lib/schemas/prescription/prescription-response.schema";

export const prescriptionApi = {
	issue: async (
		appointmentId: string,
		data: PrescriptionInput,
	): Promise<PrescriptionResponse> => {
		const response = await api.post<PrescriptionResponse>("/prescriptions", {
			appointmentId,
			medications: data.medications.trim(),
			instructions: data.instructions?.trim() || undefined,
			validUntil: data.validUntil || undefined,
		});
		return response.data;
	},

	listByAppointment: async (
		appointmentId: string,
	): Promise<PrescriptionResponse[]> => {
		const response = await api.get<PrescriptionResponse[]>(
			`/prescriptions/appointment/${appointmentId}`,
		);
		return response.data;
	},
};
