"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { ClinicWorkingHoursItem } from "@/features/schedule";
import { DAYS_OF_WEEK, type DayOfWeek } from "@/features/schedule";
import type { ClinicHoursEditorProps } from "./ClinicHoursEditor.types";
import { ClinicHoursRow } from "./ClinicHoursRow";
import { buildDefaultHoursRow } from "./clinic-hours-default-row";
import { getClinicHoursError } from "./clinic-hours-validation";
import { useSaveClinicWorkingHours } from "./use-save-clinic-working-hours";

export function ClinicHoursEditor({
	clinicId,
	savedHours,
}: ClinicHoursEditorProps) {
	const [rows, setRows] = useState<ClinicWorkingHoursItem[]>(() =>
		DAYS_OF_WEEK.map((day) =>
			buildDefaultHoursRow(
				day,
				savedHours.find((h) => h.dayOfWeek === day),
			),
		),
	);

	// Edições do usuário não podem ser sobrescritas quando os horários salvos chegam ou são recarregados.
	const editedRef = useRef(false);

	useEffect(() => {
		if (savedHours.length > 0 && !editedRef.current) {
			setRows(
				DAYS_OF_WEEK.map((day) =>
					buildDefaultHoursRow(
						day,
						savedHours.find((h) => h.dayOfWeek === day),
					),
				),
			);
		}
	}, [savedHours]);

	const { mutateAsync: saveHours, isPending } =
		useSaveClinicWorkingHours(clinicId);

	function updateRow(day: DayOfWeek, patch: Partial<ClinicWorkingHoursItem>) {
		editedRef.current = true;
		setRows((prev) =>
			prev.map((r) => (r.dayOfWeek === day ? { ...r, ...patch } : r)),
		);
	}

	async function handleSave() {
		const error = getClinicHoursError(rows);
		if (error) {
			toast.error(error);
			return;
		}
		try {
			await saveHours(rows);
			toast.success("Horários salvos com sucesso!");
		} catch {
			toast.error("Erro ao salvar horários.");
		}
	}

	return (
		<div className="space-y-3">
			{rows.map((row) => (
				<ClinicHoursRow key={row.dayOfWeek} row={row} onUpdate={updateRow} />
			))}
			<Button
				onClick={handleSave}
				disabled={isPending}
				className="w-full sm:w-auto"
			>
				{isPending ? "Salvando..." : "Salvar horários"}
			</Button>
		</div>
	);
}
