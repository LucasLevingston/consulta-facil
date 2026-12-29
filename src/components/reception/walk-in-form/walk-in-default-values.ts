import type { WalkInFormInput } from "@/lib/schemas/appointment/walk-in-appointment.schema";
import { nowLocalMinutes } from "./now-local-minutes";

export function walkInDefaultValues(): WalkInFormInput {
	return {
		patientName: "",
		patientCpf: "",
		patientPhone: "",
		identityVerified: false,
		professionalId: "",
		performedAt: nowLocalMinutes(),
		reason: "",
		paymentStatus: "UNPAID",
		paymentAmount: "",
		paymentMethod: "",
	};
}
