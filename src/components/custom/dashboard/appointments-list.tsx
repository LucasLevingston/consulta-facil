import { ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import { CustomButton } from "@/components/custom/custom-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AppointmentRow } from "./appointment-row";
import type { AppointmentsListProps } from "./appointments-list.types";

export function AppointmentsList({
	appointments,
	isProfessional,
	onConfirm,
	onComplete,
}: AppointmentsListProps) {
	return (
		<Card className="border-border bg-card">
			<CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
				<CardTitle className="text-sm font-semibold tracking-tight">
					{isProfessional ? "Próximas consultas" : "Consultas recentes"}
				</CardTitle>
				<Link href="/dashboard/appointments">
					<CustomButton variant="ghost" size="sm">
						Ver todas
						<ArrowRight className="h-3 w-3" />
					</CustomButton>
				</Link>
			</CardHeader>
			<CardContent className="divide-y divide-border p-0">
				{appointments.length === 0 ? (
					<div className="flex flex-col items-center justify-center px-6 py-12 text-center">
						<CalendarDays className="mb-3 h-8 w-8 text-muted-foreground/30" />
						<p className="text-sm text-muted-foreground">
							{isProfessional
								? "Nenhuma consulta agendada."
								: "Nenhuma consulta encontrada."}
						</p>
						{!isProfessional && (
							<Link href="/dashboard/appointments/create" className="mt-4">
								<CustomButton variant="outline" size="sm">
									Agendar agora
								</CustomButton>
							</Link>
						)}
					</div>
				) : (
					appointments.map((appointment) => (
						<AppointmentRow
							key={appointment.id}
							appointment={appointment}
							isProfessional={isProfessional}
							onConfirm={onConfirm}
							onComplete={onComplete}
						/>
					))
				)}
			</CardContent>
		</Card>
	);
}
