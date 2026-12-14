"use client";

import { useQuery } from "@tanstack/react-query";
import { professionalKeys } from "@/components/professionals/hooks";
import { professionalsListingRepository } from "@/features/professionals";

export function useProfessionalRatings(professionalId: string) {
	return useQuery({
		queryKey: professionalKeys.ratings(professionalId),
		queryFn: () => professionalsListingRepository.getRatings(professionalId),
	});
}
