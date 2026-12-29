import { Card, CardContent } from "@/components/ui/card";
import type { StatCardProps } from "./stat-card.types";

export function StatCard({ icon, count, label, colorClass }: StatCardProps) {
	return (
		<Card className="border border-border bg-card">
			<CardContent className="flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center sm:p-6">
				<div
					className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted ${colorClass}`}
				>
					{icon}
				</div>
				<div className="min-w-0">
					<p className="text-2xl font-bold tracking-tight text-foreground">
						{count}
					</p>
					<p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
						{label}
					</p>
				</div>
			</CardContent>
		</Card>
	);
}
