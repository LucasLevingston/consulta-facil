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

	// Graceful degradation when video is not enabled for this deployment
	if (!env.NEXT_PUBLIC_DAILY_ENABLED) {
		return (
			<div className="flex items-center justify-center rounded-xl border border-border bg-muted p-8">
				<p className="text-center text-sm text-muted-foreground">
					Videochamada indisponível no momento. Defina
					NEXT_PUBLIC_DAILY_ENABLED=true para habilitar.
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
