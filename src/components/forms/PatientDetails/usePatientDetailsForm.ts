"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";
import { useUserStore } from "@/store/useUserStore";
import { PatientFormValidation } from "./FormValidation";
import type { PatientDetailsProps } from "./PatientDetailsForm.types";
import { profileToFormValues } from "./profile-to-form-values";
import { PatientRegistrationValidation } from "./registration-validation";
import { toPatientFormValues } from "./to-patient-form-values";
import { toProfilePayload } from "./to-profile-payload";
import { uploadPatientFiles } from "./upload-patient-files";
import { usePrefillPatientForm } from "./use-prefill-patient-form";
import { useUpdateMyProfile } from "./use-update-my-profile";

export function usePatientDetailsForm({
	userEmail,
	type,
	defaultData,
}: Omit<PatientDetailsProps, "userId">) {
	const router = useRouter();
	const updateProfile = useUpdateMyProfile();
	const { loadUser } = useUserStore();

	const form = useForm<z.infer<typeof PatientFormValidation>>({
		resolver: zodResolver(
			type === "create" ? PatientRegistrationValidation : PatientFormValidation,
		),
		defaultValues: toPatientFormValues(userEmail, defaultData),
	});
	usePrefillPatientForm(form, userEmail, type === "edit" && !defaultData);

	async function onSubmit(values: z.infer<typeof PatientFormValidation>) {
		try {
			const saved = await updateProfile.mutateAsync(
				toProfilePayload(values, type),
			);
			toast.success("Dados salvos com sucesso!");
			if (await uploadPatientFiles(values)) await loadUser();
			// Shows what is stored and forgets the files already sent.
			if (type === "edit" && saved?.userId) {
				form.reset(profileToFormValues(userEmail, saved));
			}
			if (type === "create") router.push("/");
		} catch (error: unknown) {
			toast.error(getApiErrorMessage(error, "Erro ao salvar os dados"));
		}
	}

	return { form, onSubmit };
}
