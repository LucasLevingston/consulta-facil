import { videoRepository } from "@/features/video";
import type { VideoRoom } from "@/lib/schemas/video/video-room.schema";

/** Throws when the API answers without a room: the failure then never reaches the query cache as data. */
export async function fetchVideoRoom(
	appointmentId: string,
): Promise<VideoRoom> {
	const room = await videoRepository.getToken(appointmentId);
	if (!room.roomUrl || !room.token) {
		throw new Error("Sala de vídeo indisponível");
	}
	return room;
}
