"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
	DAYS_OF_WEEK,
	type DayOfWeek,
	type ProfessionalScheduleItem,
	type ProfessionalScheduleResponse,
} from "@/features/schedule";
import { buildDefaultRow } from "./ScheduleEditor.utils";
import { useSaveMySchedule } from "./use-save-my-schedule";
import { validateScheduleRows } from "./validate-schedule-rows";

export function useScheduleEditor(
	savedSchedule: ProfessionalScheduleResponse[],
) {
	const [rows, setRows] = useState<ProfessionalScheduleItem[]>(() =>
		DAYS_OF_WEEK.map((day) =>
			buildDefaultRow(
				day,
				savedSchedule.find((s) => s.dayOfWeek === day),
			),
		),
	);

	useEffect(() => {
		if (savedSchedule.length > 0) {
			setRows(
				DAYS_OF_WEEK.map((day) =>
					buildDefaultRow(
						day,
						savedSchedule.find((s) => s.dayOfWeek === day),
					),
				),
			);
		}
	}, [savedSchedule]);

	const { mutateAsync: saveSchedule, isPending } = useSaveMySchedule();

	function updateRow(day: DayOfWeek, patch: Partial<ProfessionalScheduleItem>) {
		setRows((prev) =>
			prev.map((r) => (r.dayOfWeek === day ? { ...r, ...patch } : r)),
		);
	}

	async function handleSave() {
		const validationError = validateScheduleRows(rows);
		if (validationError) {
			if (validationError.type === "no-active-day") {
				toast.error("Ative ao menos um dia de atendimento.");
			} else {
				toast.error(
					`Horário inválido: o término deve ser após o início (${validationError.day}).`,
				);
			}
			return;
		}
		try {
			await saveSchedule(rows);
			toast.success("Horários salvos com sucesso!");
		} catch {
			toast.error("Erro ao salvar horários.");
		}
	}

	function applyGlobalSettings(duration: number, breakTime: number) {
		setRows((prev) =>
			prev.map((r) => ({
				...r,
				consultationDurationMinutes: duration,
				breakBetweenConsultationsMinutes: breakTime,
			})),
		);
	}

	return { rows, isPending, updateRow, handleSave, applyGlobalSettings };
}
