"use client";

import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AppointmentAddressCardProps } from "./AppointmentAddressCard.types";
import { formatProfessionalAddress } from "./format-professional-address";

/** Full address of an in-person appointment; the API sends it only to the participants. */
export function AppointmentAddressCard({
	appointment,
}: AppointmentAddressCardProps) {
	const address = appointment.professionalAddress;
	if (!address || appointment.modality === "ONLINE") return null;
	if (appointment.status === "CANCELED") return null;

	const lines = formatProfessionalAddress(address);
	if (lines.length === 0) return null;

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
					<MapPin className="h-4 w-4" />
					Endereço do atendimento
				</CardTitle>
			</CardHeader>
			<CardContent className="-mt-2 space-y-0.5">
				{lines.map((line) => (
					<p key={line} className="text-sm">
						{line}
					</p>
				))}
			</CardContent>
		</Card>
	);
}
