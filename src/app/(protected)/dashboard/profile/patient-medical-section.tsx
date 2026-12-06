"use client";

import { ProfilePatientMedicalInfo } from "@/components/profile/profile-patient-medical-info";
import { useMyProfile } from "./use-my-profile";

export function PatientMedicalSection() {
	const { data: patientProfile } = useMyProfile();
	return (
		<ProfilePatientMedicalInfo
			patientProfile={patientProfile}
			isLoading={false}
		/>
	);
}
