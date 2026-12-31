"use client";

import { useState } from "react";
import { usePermission } from "@/components/auth/hooks";
import { ExamsSection } from "@/components/forms/Appointments/ExamsSection";
import { useUserStore } from "@/features/auth";
import { AnamnesisSection } from "../AnamnesisSection";
import { AppointmentPaymentSection } from "../AppointmentPaymentSection";
import { AppointmentRatingSection } from "../AppointmentRatingSection";
import { AppointmentScheduleCard } from "../AppointmentScheduleCard";
import { PrescriptionSection } from "../PrescriptionSection";
import { ProntuarioSection } from "../ProntuarioSection";
import { AppointmentAddressCard } from "./AppointmentAddressCard";
import { AppointmentCancellationCard } from "./AppointmentCancellationCard";
import type { AppointmentDetailProps } from "./AppointmentDetail.types";
import { AppointmentHeader } from "./AppointmentHeader";
import { AppointmentProfessionalCard } from "./AppointmentProfessionalCard";
import { AppointmentVideoPanel } from "./AppointmentVideoPanel";
import { useRoomToken } from "./use-room-token";

export function AppointmentDetail({ appointment }: AppointmentDetailProps) {
	const { user } = useUserStore();
	const { can } = usePermission();
	const [videoActive, setVideoActive] = useState(false);
	const [videoAppointmentId, setVideoAppointmentId] = useState<string | null>(
		null,
	);
	const {
		data: videoRoom,
		isError: videoFailed,
		isFetching: videoRetrying,
		refetch: retryVideoRoom,
	} = useRoomToken(videoAppointmentId);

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
			<AppointmentAddressCard appointment={appointment} />
			<AppointmentScheduleCard
				appointment={appointment}
				isPatient={isPatient}
				isProfessional={isProfessional}
				userId={user?.id}
				canReschedule={canReschedule}
				onVideoStart={handleVideoStart}
			/>
			{videoActive && (
				<AppointmentVideoPanel
					room={videoRoom}
					failed={videoFailed}
					retrying={videoRetrying}
					onRetry={() => retryVideoRoom()}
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
				canEdit={can("clinical-note:edit:own")}
			/>
			<PrescriptionSection
				appointmentId={appointment.id}
				canIssue={can("prescription:issue")}
			/>
			{appointment.status === "CANCELED" && appointment.cancellationReason && (
				<AppointmentCancellationCard reason={appointment.cancellationReason} />
			)}
			{isPatient && <AppointmentPaymentSection appointment={appointment} />}
			<AppointmentRatingSection appointment={appointment} canRate={canRate} />
		</div>
	);
}
