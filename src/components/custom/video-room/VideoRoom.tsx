"use client";

import { DailyProvider } from "@daily-co/daily-react";
import { useCallback } from "react";
import { env } from "@/env";
import type { VideoRoomProps } from "./VideoRoom.types";
import { VideoRoomInner } from "./VideoRoomInner";

export function VideoRoom({ room, onEnd }: VideoRoomProps) {
	const handleEnd = useCallback(async () => {
		onEnd();
	}, [onEnd]);

	// Graceful degradation when Daily.co API key is not configured
	const isDailyConfigured = !!env.NEXT_PUBLIC_DAILY_API_KEY;

	if (!isDailyConfigured) {
		return (
			<div className="flex items-center justify-center rounded-xl border border-border bg-muted p-8">
				<p className="text-center text-sm text-muted-foreground">
					Videochamada indisponível no momento. Configure
						NEXT_PUBLIC_DAILY_API_KEY para habilitar.
				</p>
			</div>
		);
	}

	return (
		<DailyProvider url={room.roomUrl} token={room.token}>
			<VideoRoomInner onEnd={handleEnd} />
		</DailyProvider>
	);
}
