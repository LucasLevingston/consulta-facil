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

	it.each([apiError("Other"), new Error("Network Error"), undefined])(
		"não mostra texto técnico",
		(error) => {
			expect(getAppointmentErrorMessage(error, "Erro")).toBe("Erro");
		},
	);
});
