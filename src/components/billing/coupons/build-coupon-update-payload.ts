import type {
	CouponResponse,
	UpdateCouponData,
	UpdateCouponPayload,
} from "@/lib/schemas/billing/coupon.schema";

export function buildCouponUpdatePayload(
	data: UpdateCouponData,
	coupon: CouponResponse,
): UpdateCouponPayload {
	const originalDate = coupon.expiresAt ? coupon.expiresAt.split("T")[0] : "";
	const { expiresAt, ...rest } = data;
	// Sem alteração na data: não envia expiresAt, o valor guardado permanece.
	if (expiresAt === undefined || expiresAt === originalDate) return rest;
	return { ...rest, expiresAt: expiresAt === "" ? null : expiresAt };
}
