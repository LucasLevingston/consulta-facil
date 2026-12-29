import { z } from "zod";

export const env = z
	.object({
		// Required: backend API URL
		NEXT_PUBLIC_API_URL: z
			.string()
			.url("NEXT_PUBLIC_API_URL must be a valid URL"),

		// Optional: Grafana Faro RUM (no-op when blank)
		NEXT_PUBLIC_GRAFANA_FARO_URL: z.string().url().optional().or(z.literal("")),

		// Optional: app version shown in Faro traces
		NEXT_PUBLIC_APP_VERSION: z.string().optional(),

		// Optional: enables Daily.co video telemedicine. A boolean flag only: the Daily key
		// stays on the server, so no secret can end up in the client bundle.
		NEXT_PUBLIC_DAILY_ENABLED: z
			.enum(["true", "false", ""])
			.optional()
			.transform((v) => v === "true"),
		// Optional: online payment of appointments. Keep in step with the API variable
		// MERCADOPAGO_APPOINTMENT_PAYMENTS_ENABLED.
		NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED: z
			.enum(["true", "false", ""])
			.optional()
			.transform((v) => v === "true"),
		// Optional: shows billing payments and wallets, which need a payment gateway on the API.
		NEXT_PUBLIC_BILLING_WALLET_ENABLED: z
			.enum(["true", "false", ""])
			.optional()
			.transform((v) => v === "true"),
	})
	.parse({
		NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
		NEXT_PUBLIC_GRAFANA_FARO_URL:
			process.env.NEXT_PUBLIC_GRAFANA_FARO_URL ?? "",
		NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION,
		NEXT_PUBLIC_DAILY_ENABLED: process.env.NEXT_PUBLIC_DAILY_ENABLED,
		NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED:
			process.env.NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED,
		NEXT_PUBLIC_BILLING_WALLET_ENABLED:
			process.env.NEXT_PUBLIC_BILLING_WALLET_ENABLED,
	});
