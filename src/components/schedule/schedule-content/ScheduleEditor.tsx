"use client";

import { Button } from "@/components/ui/button";
import { DEFAULT_BREAK } from "@/utils/constants/default-break";
import { DEFAULT_DURATION } from "@/utils/constants/default-duration";
import { ScheduleDaysList } from "./ScheduleDaysList";
import type { ScheduleEditorProps } from "./ScheduleEditor.types";
import { ScheduleGlobalSettings } from "./ScheduleGlobalSettings";
import { useScheduleEditor } from "./use-schedule-editor";

export function ScheduleEditor({ savedSchedule }: ScheduleEditorProps) {
	const { rows, isPending, updateRow, handleSave, applyGlobalSettings } =
		useScheduleEditor(savedSchedule);

	const firstActive = rows.find((r) => r.isActive);

	return (
		<div className="max-w-3xl space-y-6">
			<ScheduleGlobalSettings
				defaultDuration={
					firstActive?.consultationDurationMinutes ?? DEFAULT_DURATION
				}
				defaultBreak={
					firstActive?.breakBetweenConsultationsMinutes ?? DEFAULT_BREAK
				}
				onApply={applyGlobalSettings}
			/>
			<ScheduleDaysList rows={rows} onUpdate={updateRow} />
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
