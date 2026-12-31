import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { ProfessionalScheduleResponse } from "@/features/schedule";

vi.mock("sonner", () => ({
	toast: { success: vi.fn(), error: vi.fn() },
}));
vi.mock("./use-save-my-schedule", () => ({
	useSaveMySchedule: vi.fn(() => ({
		mutateAsync: vi.fn().mockResolvedValue(undefined),
		isPending: false,
	})),
}));

import { useScheduleEditor } from "./use-schedule-editor";

const savedMonday = (isActive: boolean): ProfessionalScheduleResponse[] =>
	[
		{
			dayOfWeek: "MONDAY",
			startTime: "09:00",
			endTime: "17:00",
			consultationDurationMinutes: 30,
			breakBetweenConsultationsMinutes: 10,
			isActive,
		},
	] as never;

describe("useScheduleEditor", () => {
	it("mantém a edição do usuário quando a agenda salva chega depois da montagem", () => {
		const { result, rerender } = renderHook(
			({ saved }: { saved: ProfessionalScheduleResponse[] }) =>
				useScheduleEditor(saved),
			{ initialProps: { saved: [] } },
		);

		act(() => {
			result.current.updateRow("MONDAY", { isActive: false });
		});
		rerender({ saved: savedMonday(true) });

		const monday = result.current.rows.find((r) => r.dayOfWeek === "MONDAY");
		expect(monday?.isActive).toBe(false);
	});

	it("aplica a agenda salva quando o usuário ainda não editou", () => {
		const { result, rerender } = renderHook(
			({ saved }: { saved: ProfessionalScheduleResponse[] }) =>
				useScheduleEditor(saved),
			{ initialProps: { saved: [] } },
		);

		rerender({ saved: savedMonday(false) });

		const monday = result.current.rows.find((r) => r.dayOfWeek === "MONDAY");
		expect(monday?.startTime).toBe("09:00");
		expect(monday?.isActive).toBe(false);
	});
});
