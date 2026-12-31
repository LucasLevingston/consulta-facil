import { useClinics } from "./use-clinics";
import type { useClinicsLocation } from "./use-clinics-location";
import { useClinicsNearby } from "./use-clinics-nearby";

export function useClinicsListSource(
	loc: ReturnType<typeof useClinicsLocation>,
) {
	const isNearbyMode = loc.userLocation !== null;
	const { data: allClinics = [] } = useClinics();
	const nearby = useClinicsNearby(
		loc.userLocation?.lat ?? null,
		loc.userLocation?.lng ?? null,
		loc.radiusKm,
	);

	return {
		isNearbyMode,
		allClinics,
		baseList: isNearbyMode ? (nearby.data ?? []) : allClinics,
		isLoading: isNearbyMode && nearby.isLoading,
		error: isNearbyMode && nearby.isError ? nearby.error : null,
	};
}
