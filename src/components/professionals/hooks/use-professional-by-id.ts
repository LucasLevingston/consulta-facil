"use client";

import { useQuery } from "@tanstack/react-query";
import { professionalsListingRepository } from "@/features/professionals";
import { professionalKeys } from "./professional-keys";

export function useProfessionalById(professionalId: string) {
	return useQuery({
		queryKey: professionalKeys.detail(professionalId),
		queryFn: () => professionalsListingRepository.getById(professionalId),
		enabled: !!professionalId,
	});
}
