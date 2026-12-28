import { z } from "zod";
import { PatientFormValidation } from "./FormValidation";

/** Registration asks for consent; disclosure stays optional. */
export const PatientRegistrationValidation = PatientFormValidation.extend({
	treatmentConsent: z
		.boolean()
		.refine(Boolean, "Aceite o consentimento de tratamento para continuar"),
	privacyConsent: z
		.boolean()
		.refine(Boolean, "Aceite a política de privacidade para continuar"),
});
