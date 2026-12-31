import { getAppointmentErrorMessage } from "@/lib/utils/get-appointment-error-message";

/** Keeps the API's rule message; the status only chooses the fallback text. */
export function getRescheduleErrorMessage(error: unknown): string {
	const status = (error as { response?: { status?: number } })?.response
		?.status;
	return getAppointmentErrorMessage(
		error,
		status === 400 || status === 409
			? "Horário indisponível para este profissional."
			: "Erro ao remarcar consulta.",
	);
}
