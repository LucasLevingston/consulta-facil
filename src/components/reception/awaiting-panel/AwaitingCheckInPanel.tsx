"use client";

import { CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AwaitingCheckInRow } from "./AwaitingCheckInRow";
import { useAwaitingCheckIn } from "./use-awaiting-check-in";

export function AwaitingCheckInPanel() {
	const { data = [], isLoading, isError } = useAwaitingCheckIn();

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
					<CalendarClock className="h-4 w-4" />
					Consultas de hoje ({data.length})
				</CardTitle>
			</CardHeader>
			<CardContent className="-mt-2">
				{isLoading ? (
					<p className="text-sm text-muted-foreground">Carregando...</p>
				) : isError ? (
					<p className="text-sm text-destructive">
						Erro ao carregar as consultas.
					</p>
				) : data.length === 0 ? (
					<p className="text-sm text-muted-foreground">
						Ninguém aguardando check-in.
					</p>
				) : (
					<ul className="max-h-[420px] space-y-2 overflow-y-auto">
						{data.map((a) => (
							<AwaitingCheckInRow key={a.id} appointment={a} />
						))}
					</ul>
				)}
			</CardContent>
		</Card>
	);
}
