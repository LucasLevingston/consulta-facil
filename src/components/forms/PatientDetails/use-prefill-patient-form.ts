"use client";

import { useEffect } from "react";
import type { UseFormReturn } from "react-hook-form";
import type { z } from "zod";
import { useMyPatientProfile } from "@/components/patients/hooks";
import type { PatientFormValidation } from "./FormValidation";
import { profileToFormValues } from "./profile-to-form-values";

/** Loads the saved profile into the edit form, keeping what was already typed. */
export function usePrefillPatientForm(
	form: UseFormReturn<z.infer<typeof PatientFormValidation>>,
	userEmail: string,
	enabled: boolean,
) {
	const { data: profile } = useMyPatientProfile(enabled);

	useEffect(() => {
		if (!enabled || !profile) return;
		form.reset(profileToFormValues(userEmail, profile), {
			keepDirtyValues: true,
		});
	}, [enabled, profile, form, userEmail]);
}
