import { describe, expect, it } from "vitest";
import { walkInFormSchema } from "./walk-in-appointment.schema";
import { toWalkInPayload } from "./walk-in-payload";

const base = {
	patientName: "Paciente Fictício",
	patientCpf: "529.982.247-25",
	identityVerified: false,
	professionalId: "pro-1",
	performedAt: "2020-01-02T10:30",
	paymentStatus: "PAID",
	paymentAmount: "150,00",
	paymentMethod: "PIX",
} as const;

describe("toWalkInPayload", () => {
	it("envia só dígitos do CPF, valor numérico e segundos na data", () => {
		const values = walkInFormSchema.parse(base);
		expect(toWalkInPayload(values)).toEqual({
			patientName: "Paciente Fictício",
			patientCpf: "52998224725",
			patientPhone: undefined,
			identityVerified: false,
			professionalId: "pro-1",
			performedAt: "2020-01-02T10:30:00",
			reason: undefined,
			paymentStatus: "PAID",
			paymentAmount: 150,
			paymentMethod: "PIX",
		});
	});

	it("omite valor e forma de pagamento quando gratuito", () => {
		const values = walkInFormSchema.parse({
			...base,
			paymentStatus: "FREE",
			paymentAmount: "",
		});
		const payload = toWalkInPayload(values);
		expect(payload.paymentAmount).toBeUndefined();
		expect(payload.paymentMethod).toBeUndefined();
	});
});
