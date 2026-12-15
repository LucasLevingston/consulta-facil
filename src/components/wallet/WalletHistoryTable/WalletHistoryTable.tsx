import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { WalletTransactionType } from "@/features/billing";
import { formatBRL } from "@/utils/format-brl";
import type { WalletHistoryTableProps } from "./WalletHistoryTable.types";

const TYPE_LABELS: Record<WalletTransactionType, string> = {
	REFERRAL_COMMISSION: "Comissão de Indicação",
	WITHDRAW: "Saque",
	DEPOSIT: "Depósito",
	ADJUSTMENT: "Ajuste",
};

const CREDIT_TYPES: WalletTransactionType[] = [
	"REFERRAL_COMMISSION",
	"DEPOSIT",
];

export function WalletHistoryTable({ transactions }: WalletHistoryTableProps) {
	if (transactions.length === 0) {
		return (
			<p className="py-6 text-center text-sm text-muted-foreground">
				Nenhuma transação encontrada.
			</p>
		);
	}

	return (
		<div className="overflow-x-auto">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Tipo</TableHead>
						<TableHead>Valor</TableHead>
						<TableHead className="hidden sm:table-cell">Descrição</TableHead>
						<TableHead>Data</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{transactions.map((t) => {
						const isCredit = CREDIT_TYPES.includes(t.type);
						return (
							<TableRow key={t.id}>
								<TableCell className="text-sm font-medium">
									{TYPE_LABELS[t.type]}
								</TableCell>
								<TableCell
									className={`text-sm tabular-nums ${isCredit ? "text-emerald-600 dark:text-emerald-400" : "text-foreground"}`}
								>
									{formatBRL(t.amount)}
								</TableCell>
								<TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
									{t.description ?? "-"}
								</TableCell>
								<TableCell className="text-sm text-muted-foreground tabular-nums">
									{new Date(t.createdAt).toLocaleDateString("pt-BR")}
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
}
