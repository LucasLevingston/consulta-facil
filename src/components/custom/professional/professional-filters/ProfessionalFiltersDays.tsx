import { cn } from "@/lib/utils/cn";
import { DAYS } from "@/utils/constants/days-of-week";
import type { useProfessionalFilters } from "./useProfessionalFilters";

export function ProfessionalFiltersDays({
	filters,
}: {
	filters: ReturnType<typeof useProfessionalFilters>;
}) {
	return (
		<div className="space-y-1.5">
			<span className="text-xs font-medium text-muted-foreground">
				Disponível nos dias
			</span>
			<div className="flex flex-wrap gap-1.5">
				{DAYS.map(({ key, label }) => (
					<button
						key={key}
						type="button"
						onClick={() => filters.toggleDay(key)}
						className={cn(
							"px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer",
							filters.selectedDays.includes(key)
								? "bg-primary text-primary-foreground border-primary"
								: "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground",
						)}
					>
						{label}
					</button>
				))}
			</div>
		</div>
	);
}
