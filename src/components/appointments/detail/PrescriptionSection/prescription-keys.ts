export const prescriptionKeys = {
	byAppointment: (appointmentId: string) =>
		["prescriptions", "appointment", appointmentId] as const,
};
