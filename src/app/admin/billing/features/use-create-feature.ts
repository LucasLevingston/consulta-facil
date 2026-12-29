"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { billingContentRepository } from "@/features/billing/repositories/billing-content.repository";
import type { CreateFeatureValues } from "@/lib/schemas/billing/feature.schema";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useCreateFeature() {
	const qc = useQueryClient();
	return useMutation({
		onError: (error) =>
			toast.error(
				getApiErrorMessage(error, "Não foi possível criar a funcionalidade."),
			),
		mutationFn: (data: CreateFeatureValues) =>
			billingContentRepository.createFeature(data),
		onSuccess: () =>
			qc.invalidateQueries({ queryKey: ["billing", "features"] }),
	});
}
