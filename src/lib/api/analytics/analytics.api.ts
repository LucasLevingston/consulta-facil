import { api } from "@/config/api";
import type {
	AppointmentAnalytics,
	FinancialAnalytics,
	ReferralAnalytics,
	SubscriptionAnalytics,
	UserAnalytics,
} from "@/lib/schemas/analytics/analytics.schema";
import type { AnalyticsPeriod } from "@/lib/schemas/analytics/professional-analytics.schema";

export const analyticsApi = {
	financial: async (period: AnalyticsPeriod): Promise<FinancialAnalytics> => {
		const res = await api.get<FinancialAnalytics>(
			"/admin/analytics/financial",
			{
				params: { period },
			},
		);
		return res.data;
	},

	users: async (period: AnalyticsPeriod): Promise<UserAnalytics> => {
		const res = await api.get<UserAnalytics>("/admin/analytics/users", {
			params: { period },
		});
		return res.data;
	},

	appointments: async (
		period: AnalyticsPeriod,
	): Promise<AppointmentAnalytics> => {
		const res = await api.get<AppointmentAnalytics>(
			"/admin/analytics/appointments",
			{ params: { period } },
		);
		return res.data;
	},

	referrals: async (period: AnalyticsPeriod): Promise<ReferralAnalytics> => {
		const res = await api.get<ReferralAnalytics>("/admin/analytics/referrals", {
			params: { period },
		});
		return res.data;
	},

	subscriptions: async (
		period: AnalyticsPeriod,
	): Promise<SubscriptionAnalytics> => {
		const res = await api.get<SubscriptionAnalytics>(
			"/admin/analytics/subscriptions",
			{ params: { period } },
		);
		return res.data;
	},
};
