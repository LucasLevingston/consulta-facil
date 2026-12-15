import { useSuspenseQuery } from "@tanstack/react-query";
import { analyticsKeys } from "@/components/analytics/hooks";
import type { AnalyticsPeriod } from "@/features/analytics";
import { analyticsRepository } from "@/features/analytics";

export function useUserAnalytics(period: AnalyticsPeriod) {
	return useSuspenseQuery({
		queryKey: analyticsKeys.users(period),
		queryFn: () => analyticsRepository.getUsers(period),
	});
}
