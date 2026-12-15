import { Card, CardContent } from "@/components/ui/card";
import type { StatCardProps } from "./stat-card.types";

export function StatCard({ icon, count, label, colorClass }: StatCardProps) {
	return (
		<Card className="border-border bg-card shadow-sm transition-shadow hover:shadow-md">
			<CardContent className="flex items-center gap-4 p-5">
				<div
					className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ring-inset ring-black/5 ${colorClass}`}
				>
					{icon}
				</div>
				<div>
					<p className="text-3xl font-extrabold tracking-tight text-foreground">
						{count}
					</p>
					<p className="text-xs font-medium text-muted-foreground">{label}</p>
				</div>
			</CardContent>
		</Card>
	);
}
