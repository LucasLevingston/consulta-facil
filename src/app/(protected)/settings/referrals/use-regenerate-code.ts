"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { billingWalletRepository } from "@/features/billing/repositories/billing-wallet.repository";

export function useRegenerateCode() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn: billingWalletRepository.regenerateReferralCode,
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["referral-stats-me"] });
			toast.success("Novo código de indicação gerado!");
		},
		onError: () => {
			toast.error("Erro ao gerar novo código.");
		},
	});
}
