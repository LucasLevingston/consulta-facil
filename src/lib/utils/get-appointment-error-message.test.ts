import { describe, expect, it } from "vitest";
import { getAppointmentErrorMessage } from "./get-appointment-error-message";

const apiError = (message: string) =>
	Object.assign(new Error("Request failed with status code 400"), {
		response: { data: { message } },
	});

describe("getAppointmentErrorMessage", () => {
	it("traduz a regra informada pela API", () => {
		expect(
			getAppointmentErrorMessage(
				apiError(
					"Professional already has an appointment scheduled at this time",
				),
				"Erro",
			),
		).toBe("Este horário já foi reservado. Escolha outro.");
	});

	it("traduz o conflito de horário do paciente", () => {
		expect(
			getAppointmentErrorMessage(
				apiError("Patient already has an appointment scheduled at this time"),
				"Erro",
			),
		).toBe(
			"Este paciente já tem uma consulta marcada neste horário. Escolha outro.",
		);
	});

	it("mostra o limite mensal do plano, que a API já envia em português", () => {
		const message =
			"Limite de 20 consultas por mês do plano atingido. Novas consultas poderão ser criadas no próximo mês ou com upgrade de plano.";
		expect(getAppointmentErrorMessage(apiError(message), "Erro")).toBe(message);
	});

	it.each([apiError("Other"), new Error("Network Error"), undefined])(
		"não mostra texto técnico",
		(error) => {
			expect(getAppointmentErrorMessage(error, "Erro")).toBe("Erro");
		},
	);
});
