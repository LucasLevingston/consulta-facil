"use client";

import { useDaily } from "@daily-co/daily-react";
import { useEffect } from "react";
import { toast } from "sonner";
import { VideoControls } from "./VideoControls";
import { VideoTiles } from "./VideoTiles";

interface Props {
	onEnd: () => void;
}

export function VideoRoomInner({ onEnd }: Props) {
	const daily = useDaily();

	useEffect(() => {
		// DailyProvider only creates the call object; nothing connects until join().
		daily?.join().catch(() => {
			toast.error("Não foi possível entrar na videochamada.");
		});
		return () => {
			// Leaving is not enough: daily-react reuses a live call object, still set to this room.
			daily?.destroy();
		};
	}, [daily]);

	return (
		<div className="flex flex-col rounded-xl overflow-hidden border border-border">
			<VideoTiles />
			<VideoControls onEnd={onEnd} />
		</div>
	);
}
