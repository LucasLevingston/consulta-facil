import { describe, expect, it } from "vitest";
import { mergeAnamnesis } from "./merge-anamnesis";

const STORED = {
	chiefComplaint: "Dor nas costas",
	currentMedications: "Losartana 50mg",
	allergies: "Dipirona",
	medicalHistory: "Hipertensão",
	familyHistory: "Diabetes",
	observations: "Retorno em 30 dias",
};

describe("mergeAnamnesis", () => {
	it("mantém os campos armazenados quando a IA devolve vazio", () => {
		const merged = mergeAnamnesis(STORED, {
			chiefComplaint: "Dor nas costas",
			allergies: "",
			currentMedications: "   ",
		});

		expect(merged.allergies).toBe("Dipirona");
		expect(merged.currentMedications).toBe("Losartana 50mg");
		expect(merged.observations).toBe("Retorno em 30 dias");
	});

	it("usa o valor extraído quando ele tem texto", () => {
		const merged = mergeAnamnesis(STORED, { allergies: "Penicilina" });

		expect(merged.allergies).toBe("Penicilina");
		expect(merged.medicalHistory).toBe("Hipertensão");
	});

	it("preenche com vazio quando não há registro armazenado", () => {
		const merged = mergeAnamnesis(null, { chiefComplaint: "Tosse" });

		expect(merged).toEqual({
			chiefComplaint: "Tosse",
			currentMedications: "",
			allergies: "",
			medicalHistory: "",
			familyHistory: "",
			observations: "",
		});
	});
});
