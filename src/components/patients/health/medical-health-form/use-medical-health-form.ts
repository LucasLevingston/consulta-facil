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
		mutate(omitEmpty(data), {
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
