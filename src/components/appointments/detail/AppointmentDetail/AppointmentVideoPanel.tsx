"use client";

import { VideoRoom } from "@/components/custom/video-room";
import type { VideoRoom as VideoRoomData } from "@/features/video";

interface Props {
	room: VideoRoomData | undefined;
	failed: boolean;
	isProfessional: boolean;
	onEnd: () => void;
}

export function AppointmentVideoPanel({
	room,
	failed,
	isProfessional,
	onEnd,
}: Props) {
	// The API answers with empty strings when the video provider could not create the room.
	if (room?.roomUrl) {
		return (
			<VideoRoom room={room} isProfessional={isProfessional} onEnd={onEnd} />
		);
	}

	return (
		<p
			role="status"
			className="rounded-xl border border-border bg-muted p-6 text-center text-sm text-muted-foreground"
		>
			{failed || room
				? "A videochamada está indisponível no momento."
				: "Conectando à videochamada..."}
		</p>
	);
}
