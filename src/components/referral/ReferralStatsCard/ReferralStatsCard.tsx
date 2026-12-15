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
		<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
			{items.map((item) => (
				<Card key={item.label}>
					<CardContent className="pt-4">
						<p className="text-sm text-muted-foreground">{item.label}</p>
						<p className="text-2xl font-bold mt-1">{item.value}</p>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
