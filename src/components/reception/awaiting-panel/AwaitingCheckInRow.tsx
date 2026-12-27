"use client";

import { format } from "date-fns";
import { ListPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { AppointmentResponse } from "@/lib/schemas/appointment/appointment-response.schema";
import { useStaffCheckIn } from "./use-staff-check-in";

export function AwaitingCheckInRow({
	appointment,
}: {
	appointment: AppointmentResponse;
}) {
	const { mutateAsync: checkIn, isPending } = useStaffCheckIn();

	async function handleCheckIn() {
		try {
			await checkIn(appointment.id);
			toast.success(`${appointment.patientName} está na fila.`);
		} catch {
			toast.error("Não foi possível colocar na fila.");
		}
	}

	return (
		<li className="flex items-center justify-between gap-3 rounded-lg border p-3">
			<div className="min-w-0">
				<p className="text-sm font-medium truncate">
					{appointment.patientName}
				</p>
				<p className="text-xs text-muted-foreground truncate">
					{format(new Date(appointment.scheduledAt), "HH:mm")} ·{" "}
					{appointment.professionalName}
				</p>
			</div>
			<Button
				size="sm"
				className="gap-1.5 shrink-0"
				onClick={handleCheckIn}
				disabled={isPending}
			>
				<ListPlus className="h-3.5 w-3.5" />
				Colocar na fila
			</Button>
		</li>
	);
}
