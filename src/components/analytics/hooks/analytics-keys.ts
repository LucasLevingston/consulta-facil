export const analyticsKeys = {
	all: ["analytics"] as const,
	financial: (period: string) =>
		[...analyticsKeys.all, "financial", period] as const,
	users: (period: string) => [...analyticsKeys.all, "users", period] as const,
	appointments: (period: string) =>
		[...analyticsKeys.all, "appointments", period] as const,
	referrals: (period: string) =>
		[...analyticsKeys.all, "referrals", period] as const,
	subscriptions: (period: string) =>
		[...analyticsKeys.all, "subscriptions", period] as const,
	professional: (period: string) =>
		[...analyticsKeys.all, "professional", period] as const,
};
