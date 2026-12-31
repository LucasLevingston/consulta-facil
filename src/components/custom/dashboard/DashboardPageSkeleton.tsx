import { Skeleton } from "@/components/ui/skeleton";

const CARD_KEYS = ["first", "second", "third"];

export function DashboardPageSkeleton() {
	return (
		<div
			className="space-y-8"
			data-testid="dashboard-skeleton"
			aria-busy="true"
		>
			<div className="space-y-2 border-b border-border pb-6">
				<Skeleton className="h-3 w-32" />
				<Skeleton className="h-8 w-64" />
			</div>
			<Skeleton className="h-24 w-full rounded-xl" />
			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{CARD_KEYS.map((key) => (
					<Skeleton key={key} className="h-20 w-full rounded-xl" />
				))}
			</div>
		</div>
	);
}
