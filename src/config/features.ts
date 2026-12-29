// Features that depend on a third-party service. Off unless the operator says the
// service is configured, so the product never advertises what it cannot deliver.
export function getFeatureFlags() {
	return {
		video: process.env.NEXT_PUBLIC_DAILY_ENABLED === "true",
		ai: process.env.NEXT_PUBLIC_AI_ENABLED === "true",
		whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_ENABLED === "true",
		monitoring: Boolean(process.env.NEXT_PUBLIC_GRAFANA_FARO_URL),
	};
}
