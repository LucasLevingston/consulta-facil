"use client";

import { Clock, DollarSign, X } from "lucide-react";
import { toast } from "sonner";
import { useCancelProcedureRequest } from "@/components/procedure-requests/hooks";
import { StatusBadge } from "@/components/procedure-requests/status-badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { formatBRL } from "@/utils/format-brl";
import type { ProfessionalRequestCardProps } from "./ProfessionalRequestCard.types";

export function ProfessionalRequestCard({
	request,
}: ProfessionalRequestCardProps) {
	const { mutateAsync: cancel, isPending } = useCancelProcedureRequest();

	async function handleCancel() {
		try {
			await cancel(request.id);
			toast.success("Solicitação cancelada.");
		} catch {
			toast.error("Erro ao cancelar solicitação.");
		}
	}

	const canCancel =
		request.status === "PENDING" || request.status === "SCHEDULED";

	return (
		<Card>
			<CardHeader className="pb-2">
				<div className="flex items-start justify-between gap-2">
					<div>
						<CardTitle className="text-sm font-medium">
							{request.serviceName}
						</CardTitle>
						<CardDescription>
							Paciente: {request.patientName ?? request.patientId}
						</CardDescription>
					</div>
					<StatusBadge status={request.status} />
				</div>
			</CardHeader>
			<CardContent className="space-y-3">
				<div className="flex items-center gap-4 text-xs text-muted-foreground">
					<span className="flex items-center gap-1">
						<DollarSign className="h-3 w-3" />
						{formatBRL(request.servicePrice)}
					</span>
					<span className="flex items-center gap-1">
						<Clock className="h-3 w-3" />
						{request.serviceDurationMinutes} min
					</span>
				</div>
				{request.notes && (
					<p className="text-xs text-muted-foreground">{request.notes}</p>
				)}
				{canCancel && (
					<div className="flex justify-end">
						<Button
							variant="ghost"
							size="sm"
							className="text-destructive h-8"
							onClick={handleCancel}
							disabled={isPending}
						>
							<X className="h-3 w-3 mr-1" />
							Cancelar
						</Button>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
