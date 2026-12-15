import { Card, CardContent } from "@/components/ui/card";
import type { StatCardProps } from "./stat-card.types";

export function StatCard({ icon, count, label, colorClass }: StatCardProps) {
	return (
		<Card className="border-border bg-card">
			<CardContent className="flex items-center gap-3 p-5">
				<div
					className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${colorClass}`}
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
