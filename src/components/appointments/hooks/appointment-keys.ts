export const appointmentKeys = {
	all: ["appointments"] as const,
	byPatient: (userId: string) =>
		[...appointmentKeys.all, "patient", userId] as const,
	byProfessional: (professionalId: string) =>
		[...appointmentKeys.all, "professional", professionalId] as const,
	adminAll: (page: number, size: number) =>
		[...appointmentKeys.all, "admin", page, size] as const,
	adminAllList: () => [...appointmentKeys.all, "admin", "all"] as const,
	patientAllList: (userId: string) =>
		[...appointmentKeys.byPatient(userId), "all"] as const,
	professionalAllList: (professionalId: string) =>
		[...appointmentKeys.byProfessional(professionalId), "all"] as const,
	detail: (id: string) => [...appointmentKeys.all, id] as const,
};
