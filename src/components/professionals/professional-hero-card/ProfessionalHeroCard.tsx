"use client";

import { Calendar, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ProfessionalResponse } from "@/features/professionals";
import { SPECIALTY_LABELS } from "@/utils/constants/profession-specialties";
import { ProfessionalHeroRating } from "./ProfessionalHeroRating";

interface ProfessionalMessaging {
	available: boolean;
	pending: boolean;
	onSend: () => void;
}

interface Props {
	professional: ProfessionalResponse;
	initials: string;
	messaging: ProfessionalMessaging;
	onSchedule: () => void;
}

export function ProfessionalHeroCard({
	professional,
	initials,
	messaging,
	onSchedule,
}: Props) {
	return (
		<Card>
			<CardContent className="p-6">
				<div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
					<div className="flex items-center gap-4">
						<Avatar className="size-16 rounded-xl ring-2 ring-border">
							<AvatarImage
								src={professional.imageUrl ?? undefined}
								alt={professional.name ?? "Profissional"}
							/>
							<AvatarFallback className="rounded-xl bg-muted text-foreground font-semibold text-lg">
								{initials}
							</AvatarFallback>
						</Avatar>
						<div className="space-y-1">
							<div className="flex flex-wrap items-center gap-2">
								<h1 className="text-xl font-bold tracking-tight text-foreground">
									{professional.name ?? "Nome não informado"}
								</h1>
								{professional.status === "ACTIVE" && (
									<Badge variant="secondary" className="text-xs font-medium">
										Verificado
									</Badge>
								)}
							</div>
							{professional.specialty && (
								<p className="text-sm text-muted-foreground">
									{SPECIALTY_LABELS[professional.specialty] ??
										professional.specialty}
								</p>
							)}
							{professional.rating != null && (
								<ProfessionalHeroRating
									rating={professional.rating}
									consultationCount={professional.consultationCount}
								/>
							)}
						</div>
					</div>
					<div className="flex gap-2 flex-wrap shrink-0">
						{messaging.available && (
							<Button
								variant="outline"
								size="sm"
								onClick={messaging.onSend}
								disabled={messaging.pending}
								className="gap-2"
							>
								<MessageCircle className="h-4 w-4" />
								Enviar mensagem
							</Button>
						)}
						<Button size="sm" onClick={onSchedule} className="gap-2">
							<Calendar className="h-4 w-4" />
							Agendar consulta
						</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
