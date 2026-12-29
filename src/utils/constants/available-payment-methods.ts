import { env } from "@/env";

/** Methods the site cannot offer while online payments are off. */
export function isPaymentMethodAvailable(method: string): boolean {
	return method !== "MERCADOPAGO" || env.NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED;
}
