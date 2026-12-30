"use client";

import { ExternalLink, Video } from "lucide-react";
import { CustomButton } from "@/components/custom/custom-button";
import { getFeatureFlags } from "@/config/features";
import type { AppointmentResponse } from "@/features/appointments";

interface Props {
	appointment: AppointmentResponse;
	isOnline: boolean;
	isPatient: boolean;
	isProfessional: boolean;
	onVideoStart: (appointmentId: string) => void;
	generatingLink: boolean;
	creatingRoom: boolean;
	/** A private room already exists, so there is no link left to generate. */
	roomReady?: boolean;
	onGenerateMeetLink: () => void;
	onStartVideoRoom: () => void;
}

export function AppointmentScheduleCardVideoActions({
	appointment,
	isOnline,
	isPatient,
	isProfessional,
	onVideoStart,
	generatingLink,
	creatingRoom,
	roomReady,
	onGenerateMeetLink,
	onStartVideoRoom,
}: Props) {
	// Room and link creation go through the video provider; without it they would only fail.
	const videoEnabled = getFeatureFlags().video;

	return (
		<>
			{isOnline && appointment.meetLink && (
				<CustomButton size="sm" className="gap-2" asChild>
					<a
						href={appointment.meetLink}
						target="_blank"
						rel="noopener noreferrer"
					>
						<Video className="h-3.5 w-3.5" />
						Entrar na consulta
						<ExternalLink className="h-3 w-3" />
					</a>
				</CustomButton>
			)}
			{videoEnabled &&
				isOnline &&
				!appointment.meetLink &&
				!roomReady &&
				isProfessional && (
					<CustomButton
						variant="outline"
						size="sm"
						className="gap-2"
						disabled={generatingLink}
						onClick={onGenerateMeetLink}
					>
						<Video className="h-3.5 w-3.5" />
						{generatingLink ? "Gerando..." : "Gerar link da videochamada"}
					</CustomButton>
				)}
			{videoEnabled &&
				isOnline &&
				isProfessional &&
				(appointment.status === "CONFIRMED" ||
					appointment.status === "PENDING") && (
					<CustomButton
						size="sm"
						className="gap-2"
						disabled={creatingRoom}
						onClick={onStartVideoRoom}
					>
						<Video className="h-3.5 w-3.5" />
						{creatingRoom ? "Iniciando..." : "Iniciar teleconsulta"}
					</CustomButton>
				)}
			{videoEnabled &&
				isOnline &&
				isPatient &&
				!appointment.meetLink &&
				(appointment.status === "CONFIRMED" ||
					appointment.status === "PENDING") && (
					<CustomButton
						size="sm"
						className="gap-2"
						onClick={() => onVideoStart(appointment.id)}
					>
						<Video className="h-3.5 w-3.5" />
						Entrar na consulta
					</CustomButton>
				)}
		</>
	);
}
