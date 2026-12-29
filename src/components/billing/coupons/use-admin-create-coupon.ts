"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { billingCouponRepository } from "@/features/billing/repositories/billing-coupon.repository";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useAdminCreateCoupon() {
	const qc = useQueryClient();
	return useMutation({
		onError: (error) =>
			toast.error(getApiErrorMessage(error, "Não foi possível criar o cupom.")),
		mutationFn: billingCouponRepository.adminCreateCoupon,
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-coupons"] }),
	});
}
