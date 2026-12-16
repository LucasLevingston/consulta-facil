"use client";

import { CalendarDays, CheckCircle2, Clock, XCircle } from "lucide-react";
import type { AppointmentResponse } from "@/features/appointments";
import { AppointmentsList } from "./appointments-list";
import { StatCard } from "./stat-card";

type Stats = {
	total: number;
	confirmed: number;
	pending: number;
	completed: number;
	canceled: number;
};

interface Props {
	stats: Stats;
	upcoming: AppointmentResponse[];
	isProfessional: boolean;
	onConfirm: (id: string) => void;
	onComplete: (id: string) => void;
}

export function DashboardStatsSection({
	stats,
	upcoming,
	isProfessional,
	onConfirm,
	onComplete,
}: Props) {
	return (
		<>
			<div className="grid grid-cols-2 gap-4 md:grid-cols-4">
				<StatCard
					icon={<CalendarDays className="h-4 w-4" />}
					count={stats.total}
					label="Total"
					colorClass="bg-muted text-muted-foreground"
				/>
				<StatCard
					icon={<CheckCircle2 className="h-4 w-4" />}
					count={stats.confirmed}
					label="Confirmadas"
					colorClass="text-emerald-600 dark:text-emerald-400"
				/>
				<StatCard
					icon={<Clock className="h-4 w-4" />}
					count={stats.pending}
					label="Pendentes"
					colorClass="text-amber-600 dark:text-amber-400"
				/>
				<StatCard
					icon={<XCircle className="h-4 w-4" />}
					count={stats.canceled}
					label="Canceladas"
					colorClass="text-red-600 dark:text-red-400"
				/>
			</div>
			<AppointmentsList
				appointments={upcoming}
				isProfessional={isProfessional}
				onConfirm={onConfirm}
				onComplete={onComplete}
			/>
		</>
	);
}
