import type { WalkInFormValues } from "./walk-in-appointment.schema";
import type { WalkInPayload } from "./walk-in-payload.types";
import { withSeconds } from "./with-seconds";

export function toWalkInPayload(values: WalkInFormValues): WalkInPayload {
	const phone = values.patientPhone?.trim();
	const reason = values.reason?.trim();
	const free = values.paymentStatus === "FREE";
	return {
		patientName: values.patientName,
		patientCpf: values.patientCpf.replace(/\D/g, ""),
		patientPhone: phone || undefined,
		identityVerified: values.identityVerified,
		professionalId: values.professionalId,
		// datetime-local gives minutes only; the API expects a full LocalDateTime.
		performedAt: withSeconds(values.performedAt),
		reason: reason || undefined,
		paymentStatus: values.paymentStatus,
		paymentAmount: free
			? undefined
			: Number(values.paymentAmount?.replace(",", ".")),
		paymentMethod: free ? undefined : values.paymentMethod || undefined,
	};
}
