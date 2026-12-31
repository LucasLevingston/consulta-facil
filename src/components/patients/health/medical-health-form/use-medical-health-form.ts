"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useMyPatientProfile } from "@/components/patients/hooks";
import {
	type UpdateMedicalRecordInput,
	updateMedicalRecordSchema,
} from "@/features/patients";
import { getBmiLabel } from "@/features/patients/services/bmi.service";
import { omitEmpty } from "@/utils/omit-empty";
import { toNumber } from "@/utils/to-number";
import { toHealthFormValues } from "./to-health-form-values";
import { useUpdateMedicalRecords } from "./use-update-medical-records";

export { getBmiLabel, toNumber };

const CLEARABLE_FIELDS = ["bloodType", "height", "weight"] as const;
const CLEARABLE_TEXT_FIELDS = [
	"allergies",
	"currentMedication",
	"familyMedicalHistory",
	"pastMedicalHistory",
] as const;

export function useMedicalHealthForm(userId: string) {
	// The medical-records route is for professionals: the patient reads /patients/me.
	const { data: profile, isError } = useMyPatientProfile();
	const { mutate, isPending } = useUpdateMedicalRecords(userId);

	const form = useForm<UpdateMedicalRecordInput>({
		resolver: zodResolver(updateMedicalRecordSchema),
		defaultValues: {
			bloodType: null,
			height: null,
			weight: null,
			allergies: "",
			currentMedication: "",
			familyMedicalHistory: "",
			pastMedicalHistory: "",
		},
	});

	useEffect(() => {
		if (profile) {
			form.reset(toHealthFormValues(profile), { keepDirtyValues: true });
		}
	}, [profile, form]);

	const height = form.watch("height");
	const weight = form.watch("weight");
	const bmi =
		height && weight && height > 0 ? weight / (height * height) : null;

	function onSubmit(data: UpdateMedicalRecordInput) {
		const payload: Partial<UpdateMedicalRecordInput> = omitEmpty(data);
		// omitEmpty drops nulls, so a cleared value would never reach the API.
		// Send explicit null only when a stored value is being cleared.
		for (const field of CLEARABLE_FIELDS) {
			if (data[field] === null && profile?.[field] != null) {
				payload[field] = null;
			}
		}
		// Text fields are dropped by omitEmpty when blank, so a cleared text would also never reach the API.
		for (const field of CLEARABLE_TEXT_FIELDS) {
			const stored = profile?.[field];
			if (!data[field]?.trim() && stored?.trim()) {
				payload[field] = null;
			}
		}
		mutate(payload, {
			onSuccess: (saved) => {
				// Shows what is stored: a field left blank keeps its previous value.
				form.reset(toHealthFormValues(saved ?? data));
				toast.success("Dados de saúde atualizados!");
			},
			onError: () => toast.error("Erro ao salvar."),
		});
	}

	return {
		form,
		bmi,
		getBmiLabel,
		toNumber,
		isPending,
		isLoaded: !!profile,
		isError,
		onSubmit,
	};
}
