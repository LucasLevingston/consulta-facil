import { Stethoscope, User } from "lucide-react";

import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/utils/format-date-time";
import { SPECIALTY_LABELS } from "@/utils/constants/profession-specialties";
import type { AppointmentRowProps } from "./appointment-row.types";

export function AppointmentRow({
	appointment,
	isProfessional,
	onConfirm,
	onComplete,
}: AppointmentRowProps) {
	const label = isProfessional
		? (appointment.patientName ?? "Paciente não definido")
		: appointment.professionalName
			? appointment.professionalName
			: "Profissional não definido";

	const icon = isProfessional ? (
		<User className="h-4 w-4" />
	) : (
		<Stethoscope className="h-4 w-4" />
	);

	return (
		<div className="flex flex-col gap-3 border-b border-border/50 px-6 py-4 transition-colors hover:bg-accent/40 sm:flex-row sm:items-center sm:justify-between">
			<div className="flex items-center gap-3">
				<div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
					{icon}
				</div>
				<div>
					<p className="text-sm font-medium text-foreground">{label}</p>
					<p className="mt-0.5 text-xs text-muted-foreground">
						{formatDateTime(new Date(appointment.scheduledAt)).dateTime}
					</p>
				</div>
			</div>
			<div className="flex items-center gap-2">
				{!isProfessional && appointment.specialty && (
					<Badge variant="outline" className="hidden text-xs sm:inline-flex">
						{SPECIALTY_LABELS[appointment.specialty] ?? appointment.specialty}
					</Badge>
				)}
				<StatusBadge status={appointment.status} />
				{isProfessional && appointment.status === "PENDING" && onConfirm && (
					<Button
						size="sm"
						variant="outline"
						className="h-7 text-xs"
						onClick={() => onConfirm(appointment.id)}
					>
						Confirmar
					</Button>
				)}
				{isProfessional && appointment.status === "CONFIRMED" && onComplete && (
					<Button
						size="sm"
						variant="outline"
						className="h-7 text-xs"
						onClick={() => onComplete(appointment.id)}
					>
						Concluir
					</Button>
				)}
			</div>
		</div>
	);
}
