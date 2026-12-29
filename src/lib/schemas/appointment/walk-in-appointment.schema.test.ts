import { describe, expect, it } from "vitest";
import { walkInFormSchema } from "./walk-in-appointment.schema";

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

describe("walkInFormSchema", () => {
	it("aceita um atendimento pago completo", () => {
		expect(walkInFormSchema.safeParse(base).success).toBe(true);
	});

	it("exige valor quando o pagamento não é gratuito", () => {
		const result = walkInFormSchema.safeParse({ ...base, paymentAmount: "" });
		expect(result.success).toBe(false);
	});

	it("dispensa valor quando o atendimento é gratuito", () => {
		const result = walkInFormSchema.safeParse({
			...base,
			paymentStatus: "FREE",
			paymentAmount: "",
		});
		expect(result.success).toBe(true);
	});

	it("recusa data no futuro", () => {
		const result = walkInFormSchema.safeParse({
			...base,
			performedAt: "2999-01-01T10:00",
		});
		expect(result.success).toBe(false);
	});
});
