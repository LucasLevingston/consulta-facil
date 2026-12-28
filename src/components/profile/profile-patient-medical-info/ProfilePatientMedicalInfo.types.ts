import type { PatientProfile } from "@/lib/schemas/patient/patient-profile.schema";

export interface ProfilePatientMedicalInfoProps {
	patientProfile:
		| Pick<
				PatientProfile,
				"allergies" | "currentMedication" | "pastMedicalHistory"
		  >
		| undefined
		| null;
	isLoading: boolean;
}
