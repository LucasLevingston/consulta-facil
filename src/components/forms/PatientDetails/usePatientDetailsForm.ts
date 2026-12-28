"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { PatientFormValidation } from "./FormValidation";
import type { PatientDetailsProps } from "./PatientDetailsForm.types";
import { toPatientFormValues } from "./to-patient-form-values";
import { toProfilePayload } from "./to-profile-payload";
import { usePrefillPatientForm } from "./use-prefill-patient-form";
import { useUpdateMyProfile } from "./use-update-my-profile";

export function usePatientDetailsForm({
	userEmail,
	type,
	defaultData,
}: Omit<PatientDetailsProps, "userId">) {
	const router = useRouter();
	const updateProfile = useUpdateMyProfile();

	const form = useForm<z.infer<typeof PatientFormValidation>>({
		resolver: zodResolver(PatientFormValidation),
		defaultValues: toPatientFormValues(userEmail, defaultData),
	});
	usePrefillPatientForm(form, userEmail, type === "edit" && !defaultData);

	async function onSubmit(values: z.infer<typeof PatientFormValidation>) {
		try {
			await updateProfile.mutateAsync(toProfilePayload(values, type));
			toast.success("Dados salvos com sucesso!");
			if (type === "create") router.push("/");
		} catch (error: unknown) {
			toast.error(
				error instanceof Error ? error.message : "Erro ao salvar os dados",
			);
		}
	}

	return { form, onSubmit };
}
