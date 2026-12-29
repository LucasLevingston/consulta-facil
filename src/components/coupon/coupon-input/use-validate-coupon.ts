"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { billingCouponRepository } from "@/features/billing/repositories/billing-coupon.repository";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useValidateCoupon() {
	return useMutation({
		onError: (error) =>
			toast.error(
				getApiErrorMessage(error, "Não foi possível validar o cupom."),
			),
		mutationFn: ({
			code,
			userId,
			amount,
		}: {
			code: string;
			userId: string;
			amount: number;
		}) => billingCouponRepository.validateCoupon(code, userId, amount),
	});
}
