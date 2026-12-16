import type { AppointmentStatus } from "@/features/appointments";
import { cn } from "@/lib/utils/cn";
import type { StatusBadgeProps } from "./StatusBadge.types";

const statusConfig: Record<
	AppointmentStatus,
	{ label: string; classes: string }
> = {
	CONFIRMED: {
		label: "Confirmada",
		classes: "border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
	},
	CHECKED_IN: {
		label: "Check-in feito",
		classes: "border-blue-500/30 text-blue-600 dark:text-blue-400",
	},
	IN_PROGRESS: {
		label: "Em atendimento",
		classes: "border-purple-500/30 text-purple-600 dark:text-purple-400",
	},
	PENDING: {
		label: "Pendente",
		classes: "border-amber-500/30 text-amber-600 dark:text-amber-400",
	},
	CANCELED: {
		label: "Cancelada",
		classes: "border-red-500/30 text-red-600 dark:text-red-400",
	},
	COMPLETED: {
		label: "Concluída",
		classes: "border-blue-500/30 text-blue-600 dark:text-blue-400",
	},
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
	const config = statusConfig[status] ?? statusConfig.PENDING;

	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
				config.classes,
			)}
		>
			<span className="h-1.5 w-1.5 rounded-full bg-current" />
			{config.label}
		</span>
	);
};
