import { Skeleton } from "@/components/ui/skeleton";

const STAT_KEYS = ["total", "confirmed", "pending", "completed"];

export function StatsSkeleton() {
	return (
		<div
			className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
			data-testid="stats-skeleton"
			aria-busy="true"
		>
			{STAT_KEYS.map((key) => (
				<Skeleton key={key} className="h-24 w-full rounded-xl" />
			))}
		</div>
	);
}
