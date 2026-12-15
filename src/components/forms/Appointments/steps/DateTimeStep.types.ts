import type { UseAppointmentFormSetupReturn } from "@/components/forms/Appointments/use-appointment-form-setup";

export type { TimeSlot } from "@/lib/types/time-slot";

export interface DateTimeStepProps {
	hook: UseAppointmentFormSetupReturn;
	step?: number;
}
