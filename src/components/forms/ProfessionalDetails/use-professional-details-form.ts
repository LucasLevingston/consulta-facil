"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { ProfessionalFormValidation } from "@/components/forms/ProfessionalDetails/FormValidation";
import type { ProfessionalDetailsProps } from "@/components/forms/ProfessionalDetails/ProfessionalDetailsForm.types";
import { useCreateProfessional } from "@/components/professionals/hooks";
import {
	PROFESSION_SPECIALTIES,
	professions,
} from "@/utils/constants/profession-specialties";
import { useUpdateProfessional } from "./use-update-professional";

export function useProfessionalDetailsForm({
	type,
	defaultData,
}: ProfessionalDetailsProps) {
	const router = useRouter();
	const createProfessional = useCreateProfessional();
	const updateProfessional = useUpdateProfessional();

	const form = useForm<z.infer<typeof ProfessionalFormValidation>>({
		resolver: zodResolver(ProfessionalFormValidation),
		defaultValues: {
			profession: defaultData?.profession ?? "",
			specialty: defaultData?.specialty ?? "",
			licenseNumber: defaultData?.licenseNumber ?? "",
		},
	});

	const selectedProfession = useWatch({
		control: form.control,
		name: "profession",
	});
	const professionOptions = professions.map((p) => ({ value: p, label: p }));
	const specialtyOptions = (
		PROFESSION_SPECIALTIES[selectedProfession] ?? []
	).map((s) => ({
		value: s,
		label: s,
	}));

	const onSubmit = async (
		values: z.infer<typeof ProfessionalFormValidation>,
	) => {
		try {
			if (type === "create") {
				await createProfessional.mutateAsync(values);
				toast.success("Dados salvos com sucesso!");
				router.push("/");
			} else {
				// A rota identifica o perfil profissional, não o usuário.
				await updateProfessional.mutateAsync({
					professionalId: defaultData?.id ?? "",
					data: values,
				});
				toast.success("Dados salvos com sucesso!");
			}
		} catch (error: unknown) {
			toast.error(
				error instanceof Error ? error.message : "Erro ao salvar os dados",
			);
		}
	};

	return {
		form,
		selectedProfession,
		professionOptions,
		specialtyOptions,
		onSubmit,
		isPending: createProfessional.isPending || updateProfessional.isPending,
		type,
	};
}
