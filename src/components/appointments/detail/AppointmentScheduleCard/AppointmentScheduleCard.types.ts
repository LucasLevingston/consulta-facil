import type { AppointmentResponse } from "@/features/appointments";

export interface AppointmentScheduleCardProps {
	appointment: AppointmentResponse;
	isPatient: boolean;
	isProfessional: boolean;
	userId: string | undefined;
	canReschedule: boolean;
	onVideoStart: (appointmentId: string) => void;
}
