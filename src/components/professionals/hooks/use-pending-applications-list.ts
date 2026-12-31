"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { professionalApplicationsRepository } from "@/features/professionals";
import { fetchAllPages } from "@/lib/utils/fetch-all-pages";
import { applicationKeys } from "./application-keys";

export function usePendingApplicationsList() {
	return useSuspenseQuery({
		queryKey: [...applicationKeys.all, "list", "all"],
		queryFn: () =>
			fetchAllPages((page) =>
				professionalApplicationsRepository.getPendingApplications(page, 100),
			),
	});
}
