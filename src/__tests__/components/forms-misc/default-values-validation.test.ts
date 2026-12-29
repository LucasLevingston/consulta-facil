import { describe, expect, it } from "vitest";

import { ProfessionalFormValidation } from "@/components/forms/ProfessionalDetails/FormValidation";

function validData() {
	return {
		profession: "MEDICO",
		specialty: "CARDIOLOGIA",
		licenseNumber: "12345",
	};
}

describe("ProfessionalFormValidation", () => {
	it("não exige dados que o formulário não grava", () => {
		const result = ProfessionalFormValidation.safeParse(validData());
		expect(result.success).toBe(true);
	});

	it.each([
		["profession", ""],
		["specialty", ""],
		["licenseNumber", "1234"],
		["licenseNumber", "1".repeat(51)],
	])("rejeita %s inválido (%s)", (field, value) => {
		const result = ProfessionalFormValidation.safeParse({
			...validData(),
			[field]: value,
		});
		expect(result.success).toBe(false);
	});
});
