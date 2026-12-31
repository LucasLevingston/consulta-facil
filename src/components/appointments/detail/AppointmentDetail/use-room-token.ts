"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchVideoRoom } from "./fetch-video-room";

export function useRoomToken(appointmentId: string | null) {
	return useQuery({
		queryKey: ["video-room", appointmentId],
		queryFn: () => fetchVideoRoom(appointmentId ?? ""),
		enabled: !!appointmentId,
		staleTime: 5 * 60 * 1000,
		// Retries are started by the user from the panel, not by the query.
		retry: false,
	});
}
