"use client";

import { useQuery } from "@tanstack/react-query";
import { getMyProfessionalProfileApi } from "@/lib/api/professionals/my-professional-profile.api";

/** A professional signed in registers only for themselves, so their own profile is used. */
export function useOwnProfessional(enabled: boolean) {
	return useQuery({
		queryKey: ["walk-in", "own-professional"],
		queryFn: getMyProfessionalProfileApi,
		enabled,
		staleTime: 5 * 60_000,
	});
}
