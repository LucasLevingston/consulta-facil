"use client";

import { VideoRoom } from "@/components/custom/video-room";
import { Button } from "@/components/ui/button";
import type { VideoRoom as VideoRoomData } from "@/features/video";

interface Props {
	room: VideoRoomData | undefined;
	failed: boolean;
	retrying: boolean;
	onRetry: () => void;
	isProfessional: boolean;
	onEnd: () => void;
}

export function AppointmentVideoPanel({
	room,
	failed,
	retrying,
	onRetry,
	isProfessional,
	onEnd,
}: Props) {
	if (room?.roomUrl) {
		return (
			<VideoRoom room={room} isProfessional={isProfessional} onEnd={onEnd} />
		);
	}

	if (failed && !retrying) {
		return (
			<div
				role="status"
				className="flex flex-col items-center gap-3 rounded-xl border border-border bg-muted p-6 text-center text-sm text-muted-foreground"
			>
				<p>A videochamada está indisponível no momento.</p>
				<Button variant="outline" size="sm" onClick={onRetry}>
					Tentar novamente
				</Button>
			</div>
		);
	}

	return (
		<p
			role="status"
			className="rounded-xl border border-border bg-muted p-6 text-center text-sm text-muted-foreground"
		>
			Conectando à videochamada...
		</p>
	);
}
