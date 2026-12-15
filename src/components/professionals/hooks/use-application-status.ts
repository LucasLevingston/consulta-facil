"use client";

import { useQuery } from "@tanstack/react-query";
import { professionalApplicationsRepository } from "@/features/professionals";
import { applicationKeys } from "./application-keys";

export function useApplicationStatus(enabled = false) {
	return useQuery({
		queryKey: applicationKeys.status(),
		queryFn: () => professionalApplicationsRepository.getApplicationStatus(),
		enabled,
		retry: false,
	});
}
