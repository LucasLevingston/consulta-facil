export interface PatientSummary {
	/** Lista do profissional: id do usuário. Lista do admin: id do perfil. */
	id: string;
	/** Só a lista do admin envia. */
	userId?: string;
	name: string;
	lastAppointment: string | null;
	totalAppointments: number;
}

export interface ProfessionalPatientsParams {
	page?: number;
	size?: number;
	search?: string;
	sort?: "name" | "recent";
}
