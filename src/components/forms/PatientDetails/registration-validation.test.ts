import { describe, expect, it } from "vitest";
import { PatientRegistrationValidation } from "./registration-validation";

const consents = PatientRegistrationValidation.pick({
	treatmentConsent: true,
	privacyConsent: true,
	disclosureConsent: true,
});

describe("PatientRegistrationValidation", () => {
	it("requires the treatment and privacy consents", () => {
		const result = consents.safeParse({
			treatmentConsent: false,
			privacyConsent: false,
			disclosureConsent: false,
		});
		expect(result.error?.issues.map((i) => i.path[0])).toEqual([
			"treatmentConsent",
			"privacyConsent",
		]);
	});

	it("keeps disclosure optional", () => {
		const result = consents.safeParse({
			treatmentConsent: true,
			privacyConsent: true,
			disclosureConsent: false,
		});
		expect(result.success).toBe(true);
	});
});
