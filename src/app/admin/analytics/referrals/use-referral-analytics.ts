import { useSuspenseQuery } from "@tanstack/react-query";
import { analyticsKeys } from "@/components/analytics/hooks";
import type { AnalyticsPeriod } from "@/features/analytics";
import { analyticsRepository } from "@/features/analytics";

export function useReferralAnalytics(period: AnalyticsPeriod) {
	return useSuspenseQuery({
		queryKey: analyticsKeys.referrals(period),
		queryFn: () => analyticsRepository.getReferrals(period),
	});
}
