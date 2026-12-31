"use client";

import { useQuery } from "@tanstack/react-query";
import { clinicKeys } from "@/components/clinic/hooks";
import { clinicsRepository } from "@/features/clinics";

/**
 * Nearby clinics for a real location only. Without coordinates the query is
 * disabled, so /clinics/nearby is never called with lat=0&lng=0. A failed
 * request surfaces as `isError` instead of throwing to a Suspense boundary.
 */
export function useClinicsNearby(
	lat: number | null,
	lng: number | null,
	radiusKm = 50,
) {
	return useQuery({
		queryKey: clinicKeys.nearby(lat ?? 0, lng ?? 0, radiusKm),
		queryFn: () => {
			if (lat === null || lng === null) return Promise.resolve([]);
			return clinicsRepository.getNearby(lat, lng, radiusKm);
		},
		enabled: lat !== null && lng !== null,
	});
}
