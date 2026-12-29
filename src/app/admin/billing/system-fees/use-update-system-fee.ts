"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { billingContentRepository } from "@/features/billing/repositories/billing-content.repository";
import type { UpdateSystemFeeValues } from "@/lib/schemas/billing/system-fee.schema";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useUpdateSystemFee() {
	const qc = useQueryClient();
	return useMutation({
		onError: (error) =>
			toast.error(getApiErrorMessage(error, "Não foi possível salvar a taxa.")),
		mutationFn: ({ id, data }: { id: string; data: UpdateSystemFeeValues }) =>
			billingContentRepository.updateSystemFee(id, data),
		onSuccess: () =>
			qc.invalidateQueries({ queryKey: ["billing", "system-fees"] }),
	});
}
