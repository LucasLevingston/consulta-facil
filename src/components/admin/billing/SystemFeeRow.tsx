"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TableCell, TableRow } from "@/components/ui/table";
import { PAYMENT_TYPE_LABELS } from "@/utils/constants/payment-type-labels";
import { formatCurrency } from "@/utils/format-currency";
import { formatPercent } from "@/utils/format-percent";
import type { SystemFeeRowProps } from "./SystemFeeRow.types";

export function SystemFeeRow({
	fee,
	isEditing,
	fixedFee,
	setFixedFee,
	percentageFee,
	setPercentageFee,
	onSave,
	onEdit,
	onCancel,
	saving,
}: SystemFeeRowProps) {
	return (
		<TableRow>
			<TableCell className="font-medium">
				{PAYMENT_TYPE_LABELS[fee.paymentType] ?? fee.paymentType}
			</TableCell>
			<TableCell className="tabular-nums">
				{isEditing ? (
					<Input
						type="number"
						value={fixedFee}
						onChange={(e) => setFixedFee(e.target.value)}
						className="w-24"
					/>
				) : (
					formatCurrency(fee.fixedFee)
				)}
			</TableCell>
			<TableCell className="tabular-nums">
				{isEditing ? (
					<Input
						type="number"
						value={percentageFee}
						onChange={(e) => setPercentageFee(e.target.value)}
						className="w-24"
					/>
				) : (
					formatPercent(fee.percentageFee)
				)}
			</TableCell>
			<TableCell>
				<span
					className={`inline-flex items-center gap-1.5 text-xs font-medium ${fee.active ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground"}`}
				>
					<span
						className={`h-1.5 w-1.5 rounded-full ${fee.active ? "bg-emerald-500" : "bg-muted-foreground/50"}`}
					/>
					{fee.active ? "Ativo" : "Inativo"}
				</span>
			</TableCell>
			<TableCell>
				{isEditing ? (
					<div className="flex gap-2">
						<Button size="sm" onClick={onSave} disabled={saving}>
							Salvar
						</Button>
						<Button size="sm" variant="outline" onClick={onCancel}>
							Cancelar
						</Button>
					</div>
				) : (
					<Button size="sm" variant="ghost" onClick={onEdit}>
						Editar
					</Button>
				)}
			</TableCell>
		</TableRow>
	);
}
