import { Card, CardContent } from "@/components/ui/card";
import { formatBRL } from "@/utils/format-brl";
import type { ReferralStatsCardProps } from "./ReferralStatsCard.types";

export function ReferralStatsCard({ stats }: ReferralStatsCardProps) {
	const items = [
		{ label: "Total Indicados", value: String(stats.totalReferred) },
		{ label: "Comissões Pendentes", value: String(stats.pendingCommissions) },
		{
			label: "Comissões Disponíveis",
			value: String(stats.availableCommissions),
		},
		{ label: "Saldo Disponível", value: formatBRL(stats.availableBalance) },
	];

	return (
		<div className="grid grid-cols-2 gap-4 md:grid-cols-4">
			{items.map((item) => (
				<Card key={item.label}>
					<CardContent className="pt-5">
						<p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
							{item.label}
						</p>
						<p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
							{item.value}
						</p>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
