"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { billingCouponRepository } from "@/features/billing/repositories/billing-coupon.repository";
import type { UpdateCouponPayload } from "@/lib/schemas/billing/coupon.schema";
import { getApiErrorMessage } from "@/lib/utils/get-api-error-message";

export function useAdminUpdateCoupon() {
	const qc = useQueryClient();
	return useMutation({
		onError: (error) =>
			toast.error(
				getApiErrorMessage(error, "Não foi possível salvar o cupom."),
			),
		mutationFn: ({ id, data }: { id: string; data: UpdateCouponPayload }) =>
			billingCouponRepository.adminUpdateCoupon(id, data),
		onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-coupons"] }),
	});
}
