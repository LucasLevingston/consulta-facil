"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { billingContentRepository } from "@/features/billing/repositories/billing-content.repository";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useDeleteFeature() {
	const qc = useQueryClient();
	return useMutation({
		onError: (error) =>
			toast.error(
				getApiErrorMessage(error, "Não foi possível excluir a funcionalidade."),
			),
		mutationFn: (id: string) => billingContentRepository.deleteFeature(id),
		onSuccess: () =>
			qc.invalidateQueries({ queryKey: ["billing", "features"] }),
	});
}
