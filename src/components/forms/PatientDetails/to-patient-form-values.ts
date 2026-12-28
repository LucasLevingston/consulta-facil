import type { z } from "zod";
import type { PatientFormValidation } from "./FormValidation";
import type { PatientDetailsProps } from "./PatientDetailsForm.types";

export function toPatientFormValues(
	userEmail: string,
	data?: PatientDetailsProps["defaultData"],
): z.infer<typeof PatientFormValidation> {
	return {
		name: data?.name ?? "",
		email: data?.email ?? userEmail,
		phone: data?.phone ?? "",
		birthDate: data?.birthDate ?? new Date(),
		gender: data?.gender ?? "MALE",
		address: data?.address ?? "",
		occupation: data?.occupation ?? "",
		emergencyContactName: data?.emergencyContactName ?? "",
		emergencyContactNumber: data?.emergencyContactNumber ?? "",
		allergies: data?.allergies ?? "",
		currentMedication: data?.currentMedication ?? "",
		familyMedicalHistory: data?.familyMedicalHistory ?? "",
		pastMedicalHistory: data?.pastMedicalHistory ?? "",
		identificationDocumentType:
			data?.identificationDocumentType ?? "Birth Certificate",
		cpf: data?.cpf ?? "",
		identificationDocument: undefined,
		imageProfile: undefined,
		treatmentConsent: data?.treatmentConsent ?? false,
		disclosureConsent: data?.disclosureConsent ?? false,
		privacyConsent: data?.privacyConsent ?? false,
	};
}
