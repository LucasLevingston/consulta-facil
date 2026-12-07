"use client";

import { useSuspenseQuery } from "@tanstack/react-query";
import { professionalApplicationsRepository } from "@/features/professionals";
import { applicationKeys } from "./application-keys";

export function useApplicationStatus() {
	return useSuspenseQuery({
		queryKey: applicationKeys.status(),
		queryFn: () => professionalApplicationsRepository.getApplicationStatus(),
		retry: false,
	});
}
