"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	applicationKeys,
	professionalKeys,
} from "@/components/professionals/hooks";
import { professionalProfileRepository } from "@/features/professionals";
import type { CreateProfessionalInput } from "@/lib/schemas/professional/create-professional.schema";

export function useUpdateProfessional() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: ({
			professionalId,
			data,
		}: {
			professionalId: string;
			data: CreateProfessionalInput;
		}) => professionalProfileRepository.update(professionalId, data),
		onSuccess: () =>
			Promise.all([
				queryClient.invalidateQueries({ queryKey: professionalKeys.all }),
				// As configurações preenchem o formulário a partir desta consulta.
				queryClient.invalidateQueries({ queryKey: applicationKeys.status() }),
			]),
	});
}
