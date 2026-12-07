"use client";

import { useState } from "react";
import { usePermission } from "@/components/auth/hooks";
import { VideoRoom } from "@/components/custom/video-room";
import { ExamsSection } from "@/components/forms/Appointments/ExamsSection";
import { useUserStore } from "@/features/auth";
import { AnamnesisSection } from "../AnamnesisSection";
import { AppointmentPaymentSection } from "../AppointmentPaymentSection";
import { AppointmentRatingSection } from "../AppointmentRatingSection";
import { AppointmentScheduleCard } from "../AppointmentScheduleCard";
import { ProntuarioSection } from "../ProntuarioSection";
import { AppointmentCancellationCard } from "./AppointmentCancellationCard";
import type { AppointmentDetailProps } from "./AppointmentDetail.types";
import { AppointmentHeader } from "./AppointmentHeader";
import { AppointmentProfessionalCard } from "./AppointmentProfessionalCard";
import { useRoomToken } from "./use-room-token";

export function AppointmentDetail({ appointment }: AppointmentDetailProps) {
	const { user } = useUserStore();
	const { can } = usePermission();
	const [videoActive, setVideoActive] = useState(false);
	const [videoAppointmentId, setVideoAppointmentId] = useState<string | null>(
		null,
	);
	const { data: videoRoom } = useRoomToken(videoAppointmentId);

	const role = user?.role ?? "PATIENT";
	const isPatient = role === "PATIENT";
	const isProfessional = role === "PROFESSIONAL" || role === "ADMIN";
	const canRate =
		isPatient &&
		appointment.status === "COMPLETED" &&
		appointment.rating == null;
	const canReschedule =
		appointment.status === "PENDING" || appointment.status === "CONFIRMED";

	function handleVideoStart(appointmentId: string) {
		setVideoAppointmentId(appointmentId);
		setVideoActive(true);
	}

	return (
		<div className="mx-auto max-w-2xl space-y-6">
			<AppointmentHeader appointment={appointment} />
			<AppointmentProfessionalCard appointment={appointment} />
			<AppointmentScheduleCard
				appointment={appointment}
				isPatient={isPatient}
				isProfessional={isProfessional}
				userId={user?.id}
				canReschedule={canReschedule}
				videoRoom={videoRoom}
				onVideoStart={handleVideoStart}
			/>
			{videoActive && videoRoom && (
				<VideoRoom
					room={videoRoom}
					isProfessional={isProfessional}
					onEnd={() => setVideoActive(false)}
				/>
			)}
			<ExamsSection
				appointmentId={appointment.id}
				isPatient={can("exam:review:patient")}
				isProfessional={can("exam:manage")}
			/>
			<AnamnesisSection
				appointmentId={appointment.id}
				canEdit={can("appointment:anamnesis:save")}
				showAiHelper={can("exam:review:patient")}
			/>
			<ProntuarioSection
				appointmentId={appointment.id}
				canEdit={can("clinical-note:edit:own", {
					userId: user?.id,
					ownerId: appointment.professionalId,
				})}
			/>
			{appointment.status === "CANCELED" && appointment.cancellationReason && (
				<AppointmentCancellationCard reason={appointment.cancellationReason} />
			)}
			{isPatient && <AppointmentPaymentSection appointment={appointment} />}
			<AppointmentRatingSection appointment={appointment} canRate={canRate} />
		</div>
	);
}
