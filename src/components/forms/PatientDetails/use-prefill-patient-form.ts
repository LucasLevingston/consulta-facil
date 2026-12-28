"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { z } from "zod";
import { patientKeys } from "@/components/patients/hooks";
import { patientsRepository } from "@/features/patients";
import type { PatientFormValidation } from "./FormValidation";
import { toPatientFormValues } from "./to-patient-form-values";

/** Loads the saved profile into the edit form, keeping what was already typed. */
export function usePrefillPatientForm(
	form: UseFormReturn<z.infer<typeof PatientFormValidation>>,
	userEmail: string,
	enabled: boolean,
) {
	const { data: profile } = useQuery({
		queryKey: patientKeys.me(),
		queryFn: () => patientsRepository.getMyProfile(),
		enabled,
	});

	useEffect(() => {
		if (!enabled || !profile) return;
		const saved = Object.fromEntries(
			Object.entries(profile).filter(([, value]) => value !== null),
		);
		form.reset(
			toPatientFormValues(userEmail, {
				...saved,
				birthDate: profile.birthDate
					? new Date(`${profile.birthDate.slice(0, 10)}T00:00:00`)
					: undefined,
			}),
			{ keepDirtyValues: true },
		);
	}, [enabled, profile, form, userEmail]);
}
