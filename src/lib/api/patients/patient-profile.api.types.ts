export interface PatientSummary {
	id: string;
	name: string;
	/** Absent in the admin listing. */
	lastAppointment?: string;
	totalAppointments?: number;
}

export interface ProfessionalPatientsParams {
	page?: number;
	size?: number;
	search?: string;
	sort?: "name" | "recent";
}
