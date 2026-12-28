"use client";

import { useQuery } from "@tanstack/react-query";
import { patientsRepository } from "@/features/patients";
import { patientKeys } from "./patient-keys";

/** The signed-in patient's own profile, including the health data they typed. */
export function useMyPatientProfile(enabled = true) {
	return useQuery({
		queryKey: patientKeys.me(),
		queryFn: () => patientsRepository.getMyProfile(),
		enabled,
	});
}
