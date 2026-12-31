import { describe, expect, it } from "vitest";
import { updateMedicalRecordSchema } from "./update-medical-record.schema";

describe("updateMedicalRecordSchema", () => {
	it("aceita objeto vazio (todos opcionais)", () => {
		expect(updateMedicalRecordSchema.safeParse({}).success).toBe(true);
	});

	it("aceita boolean para campos de consentimento", () => {
		const result = updateMedicalRecordSchema.safeParse({
			privacyConsent: true,
			treatmentConsent: false,
			disclosureConsent: true,
		});
		expect(result.success).toBe(true);
	});

	it("aceita null para limpar textos clínicos", () => {
		const result = updateMedicalRecordSchema.safeParse({
			allergies: null,
			currentMedication: null,
			familyMedicalHistory: null,
			pastMedicalHistory: null,
		});
		expect(result.success).toBe(true);
	});

	it("rejeita boolean passado como string", () => {
		const result = updateMedicalRecordSchema.safeParse({
			privacyConsent: "true",
		});
		expect(result.success).toBe(false);
	});

	it("usa mensagens em português para altura e peso", () => {
		const tall = updateMedicalRecordSchema.safeParse({ height: 3 });
		const light = updateMedicalRecordSchema.safeParse({ weight: 0 });
		const notNumber = updateMedicalRecordSchema.safeParse({ weight: "70" });
		expect(tall.success).toBe(false);
		expect(light.success).toBe(false);
		expect(notNumber.success).toBe(false);
		if (!tall.success) {
			expect(tall.error.issues[0]?.message).toBe(
				"Altura deve ser de no máximo 2,7 m",
			);
		}
		if (!light.success) {
			expect(light.error.issues[0]?.message).toBe(
				"Peso deve ser de pelo menos 1 kg",
			);
		}
		if (!notNumber.success) {
			expect(notNumber.error.issues[0]?.message).toBe(
				"Peso deve ser um número",
			);
		}
	});
});
