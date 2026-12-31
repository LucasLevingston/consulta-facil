import { getApiErrorMessage } from "./get-api-error-message";

// The booking rules of the API answer in English.
const MESSAGES: Record<string, string> = {
	"Appointment must be scheduled in the future": "Escolha um horário futuro.",
	"Time is outside the professional's working hours":
		"Horário fora do atendimento do profissional.",
	"Professional already has an appointment scheduled at this time":
		"Este horário já foi reservado. Escolha outro.",
	"Patient already has an appointment scheduled at this time":
		"Este paciente já tem uma consulta marcada neste horário. Escolha outro.",
	"Professional is not accepting appointments":
		"Este profissional não está aceitando agendamentos.",
	"This service is no longer available":
		"Este serviço não está mais disponível.",
};

// The API already writes these in Portuguese, so the text is shown as it comes.
const PASS_THROUGH: RegExp[] = [
	/^Limite de \d+ consultas por mês do plano atingido\./,
];

export function getAppointmentErrorMessage(
	error: unknown,
	fallback: string,
): string {
	const message = getApiErrorMessage(error, "");
	if (PASS_THROUGH.some((pattern) => pattern.test(message))) {
		return message;
	}
	return MESSAGES[message] ?? fallback;
}
