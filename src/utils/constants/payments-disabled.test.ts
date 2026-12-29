import { describe, expect, it, vi } from "vitest";
import { BILLING_NAV_SECTIONS } from "@/app/admin/billing/billing-nav.constants";
import { isPaymentMethodAvailable } from "./available-payment-methods";
import { SETTINGS_LINKS } from "./settings-links";

vi.mock("@/env", () => ({
	env: {
		NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED: false,
		NEXT_PUBLIC_BILLING_WALLET_ENABLED: false,
	},
}));

describe("payments turned off", () => {
	it("does not offer online payment", () => {
		expect(isPaymentMethodAvailable("MERCADOPAGO")).toBe(false);
		expect(isPaymentMethodAvailable("CASH")).toBe(true);
	});

	it("does not link to wallets or billing payments", () => {
		const hrefs = [...SETTINGS_LINKS, ...BILLING_NAV_SECTIONS].map(
			(item) => item.href,
		);
		expect(hrefs).not.toContain("/settings/wallet");
		expect(hrefs).not.toContain("/admin/billing/wallets");
		expect(hrefs).not.toContain("/admin/billing/payments");
		expect(hrefs).toContain("/settings/billing");
	});
});
