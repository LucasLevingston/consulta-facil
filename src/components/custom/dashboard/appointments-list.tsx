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
		<Card className="border-border bg-card shadow-sm">
			<CardHeader className="flex flex-row items-center justify-between border-b border-border/60 pb-4">
				<div>
					<CardTitle className="text-base font-semibold">
						{isProfessional ? "Próximas consultas" : "Consultas recentes"}
					</CardTitle>
					<p className="mt-0.5 text-xs text-muted-foreground">
						{appointments.length > 0
							? `${appointments.length} consulta${appointments.length !== 1 ? "s" : ""}`
							: "Nenhuma consulta"}
					</p>
				</div>
				<Link href="/dashboard/appointments">
					<CustomButton variant="secondary">
						Ver todas
						<ArrowRight className="h-3.5 w-3.5" />
					</CustomButton>
				</Link>
			</CardHeader>
			<CardContent className="space-y-2 p-4">
				{appointments.length === 0 ? (
					<div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-muted/20 py-12 text-center">
						<div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-muted">
							<CalendarDays className="h-7 w-7 text-muted-foreground/50" />
						</div>
						<p className="text-sm font-medium text-muted-foreground">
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
