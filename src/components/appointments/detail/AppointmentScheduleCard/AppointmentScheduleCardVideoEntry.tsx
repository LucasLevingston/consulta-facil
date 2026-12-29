import type { ComponentProps } from "react";
import { AppointmentScheduleCardVideoActions } from "./AppointmentScheduleCardVideoActions";
import { isVideoRoomUrl } from "./is-video-room-url";

// Rooms of our video provider are private: they open inside the app, which sends the access token.
export function AppointmentScheduleCardVideoEntry(
	props: ComponentProps<typeof AppointmentScheduleCardVideoActions>,
) {
	const roomReady = isVideoRoomUrl(props.appointment.meetLink ?? "");

	return (
		<AppointmentScheduleCardVideoActions
			{...props}
			appointment={
				roomReady
					? { ...props.appointment, meetLink: undefined }
					: props.appointment
			}
			roomReady={roomReady}
		/>
	);
}
