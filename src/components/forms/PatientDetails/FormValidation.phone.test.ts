import { describe, expect, it } from "vitest";
import { PatientFormValidation } from "./FormValidation";

const valid = {
	name: "Paciente Fictício",
	email: "paciente@example.com",
	phone: "(83) 99999-9999",
	birthDate: new Date("1990-01-01"),
	gender: "",
	address: "Rua Fictícia, 100",
	occupation: "Analista",
	emergencyContactName: "Contato Fictício",
	emergencyContactNumber: "(83) 98888-8888",
	allergies: "",
	currentMedication: "",
	familyMedicalHistory: "",
	pastMedicalHistory: "",
	identificationDocumentType: "",
	cpf: "529.982.247-25",
	treatmentConsent: true,
	disclosureConsent: true,
	privacyConsent: true,
};

describe("PatientFormValidation phone numbers", () => {
	it("accepts 10 or 11 digits for both phone fields", () => {
		expect(PatientFormValidation.safeParse(valid).success).toBe(true);
		expect(
			PatientFormValidation.safeParse({
				...valid,
				phone: "8299999999",
				emergencyContactNumber: "83999999999",
			}).success,
		).toBe(true);
	});

	it.each(["1", "123456789"])(
		"rejects phone %j with fewer than 10 digits",
		(phone) => {
			const result = PatientFormValidation.safeParse({ ...valid, phone });
			expect(result.success).toBe(false);
		},
	);

	it.each(["1", "8299999999999"])(
		"rejects emergencyContactNumber %j outside 10-11 digits",
		(emergencyContactNumber) => {
			const result = PatientFormValidation.safeParse({
				...valid,
				emergencyContactNumber,
			});
			expect(result.success).toBe(false);
		},
	);

	it("rejects an empty emergency contact number", () => {
		expect(
			PatientFormValidation.safeParse({ ...valid, emergencyContactNumber: "" })
				.success,
		).toBe(false);
	});
});
