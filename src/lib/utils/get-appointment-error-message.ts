import { getApiErrorMessage } from "./get-api-error-message";

// The booking rules of the API answer in English.
const MESSAGES: Record<string, string> = {
	"Appointment must be scheduled in the future": "Escolha um horário futuro.",
	"Time is outside the professional's working hours":
		"Horário fora do atendimento do profissional.",
	"Professional already has an appointment scheduled at this time":
		"Este horário já foi reservado. Escolha outro.",
	"Professional is not accepting appointments":
		"Este profissional não está aceitando agendamentos.",
	"This service is no longer available":
		"Este serviço não está mais disponível.",
};

export function getAppointmentErrorMessage(
	error: unknown,
	fallback: string,
): string {
	return MESSAGES[getApiErrorMessage(error, "")] ?? fallback;
}
