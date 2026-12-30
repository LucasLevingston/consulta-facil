"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { SCHEDULE_LIMITS } from "@/constants/schedule-limits";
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

	// Edições do usuário não podem ser sobrescritas quando a agenda salva chega ou é recarregada.
	const editedRef = useRef(false);

	useEffect(() => {
		if (savedSchedule.length > 0 && !editedRef.current) {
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
		editedRef.current = true;
		setRows((prev) =>
			prev.map((r) => (r.dayOfWeek === day ? { ...r, ...patch } : r)),
		);
	}

	async function handleSave() {
		const validationError = validateScheduleRows(rows);
		if (validationError) {
			if (validationError.type === "no-active-day") {
				toast.error("Ative ao menos um dia de atendimento.");
			} else if (validationError.type === "invalid-duration") {
				toast.error(
					`A duração da consulta deve ficar entre ${SCHEDULE_LIMITS.durationMin} e ${SCHEDULE_LIMITS.durationMax} minutos.`,
				);
			} else if (validationError.type === "invalid-break") {
				toast.error(
					`O intervalo deve ficar entre ${SCHEDULE_LIMITS.breakMin} e ${SCHEDULE_LIMITS.breakMax} minutos.`,
				);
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
		editedRef.current = true;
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
