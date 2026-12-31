import { describe, expect, it } from "vitest";
import { getFortalezaClock } from "@/lib/utils/get-fortaleza-clock";
import { prescriptionSchema } from "./prescription.schema";

describe("prescriptionSchema", () => {
	it("aceita medicamentos com data de validade válida", () => {
		const result = prescriptionSchema.safeParse({
			medications: "Dipirona 500mg, 1 comprimido de 8/8h",
			instructions: "Tomar após as refeições",
			validUntil: "2027-01-31",
		});
		expect(result.success).toBe(true);
	});

	it("aceita validade vazia (sem prazo)", () => {
		expect(
			prescriptionSchema.safeParse({
				medications: "Paracetamol 750mg",
				validUntil: "",
			}).success,
		).toBe(true);
	});

	it("rejeita medicamentos vazios ou só com espaços", () => {
		const result = prescriptionSchema.safeParse({
			medications: "   ",
			validUntil: "",
		});
		expect(result.success).toBe(false);
	});

	it("aceita validade no dia da emissão", () => {
		const today = getFortalezaClock().ymd;
		expect(
			prescriptionSchema.safeParse({
				medications: "Dipirona",
				validUntil: today,
			}).success,
		).toBe(true);
	});

	it("rejeita validade anterior à data de emissão", () => {
		const yesterday = getFortalezaClock(
			new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
		).ymd;
		const result = prescriptionSchema.safeParse({
			medications: "Dipirona",
			validUntil: yesterday,
		});
		expect(result.success).toBe(false);
	});

	it("rejeita data fora do formato AAAA-MM-DD", () => {
		const result = prescriptionSchema.safeParse({
			medications: "Dipirona 500mg",
			validUntil: "31/01/2027",
		});
		expect(result.success).toBe(false);
	});
});
