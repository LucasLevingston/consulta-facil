import type { PatientProfile } from "@/lib/schemas/patient/patient-profile.schema";
import { toPatientFormValues } from "./to-patient-form-values";

export function profileToFormValues(
	userEmail: string,
	profile: PatientProfile,
) {
	const saved = Object.fromEntries(
		Object.entries(profile).filter(([, value]) => value !== null),
	);
	return toPatientFormValues(userEmail, {
		...saved,
		birthDate: profile.birthDate
			? new Date(`${profile.birthDate.slice(0, 10)}T00:00:00`)
			: undefined,
	});
}
