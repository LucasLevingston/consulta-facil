"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/config/api";
import type { ProfessionalResponse } from "@/lib/schemas/professional/professional-response.schema";

/** Receptionists and admins search by name. The API checks the clinic on save. */
export function useProfessionalSearch(name: string) {
	const term = name.trim();
	return useQuery({
		queryKey: ["walk-in", "professionals", term],
		queryFn: async () => {
			const response = await api.get<{ content: ProfessionalResponse[] }>(
				"/professionals",
				{ params: { name: term, size: 10 } },
			);
			return response.data.content;
		},
		enabled: term.length >= 3,
	});
}
