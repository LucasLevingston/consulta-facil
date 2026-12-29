"use client";

import { CustomButton } from "@/components/custom/custom-button";
import type { PrescriptionFormActionsProps } from "./PrescriptionFormActions.types";

export function PrescriptionFormActions({
	isPending,
	onCancel,
}: PrescriptionFormActionsProps) {
	return (
		<div className="flex gap-2 pt-1">
			<CustomButton type="submit" size="sm" disabled={isPending}>
				{isPending ? "Emitindo..." : "Emitir receita"}
			</CustomButton>
			<CustomButton type="button" variant="ghost" size="sm" onClick={onCancel}>
				Cancelar
			</CustomButton>
		</div>
	);
}
