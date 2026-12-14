"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { professionalApplicationsRepository } from "@/features/professionals";
import type { ProfessionalResponse } from "@/lib/schemas/professional/professional-response.schema";
import { applicationKeys } from "./application-keys";

export function useApplicationStatus(enabled = false) {
	return useQuery({
		queryKey: applicationKeys.status(),
		queryFn: async (): Promise<ProfessionalResponse | null> => {
			try {
				return await professionalApplicationsRepository.getApplicationStatus();
			} catch (err: unknown) {
				if (axios.isAxiosError(err) && err.response?.status === 404)
					return null;
				throw err;
			}
		},
		enabled,
		retry: false,
	});
}
