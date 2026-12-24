import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/hooks", () => ({
	usePermission: vi.fn(),
}));

vi.mock("@/providers/query-boundary", () => ({
	QueryBoundary: ({ children, isLoading }: unknown) =>
		isLoading ? <div>Loading...</div> : children,
}));

vi.mock("./ScheduleEditor", () => ({
	ScheduleEditor: ({ savedSchedule }: unknown) => (
		<div data-testid="schedule-editor">
			Schedule items: {JSON.stringify(savedSchedule)}
		</div>
	),
}));

vi.mock("./use-my-schedule", () => ({
	useMySchedule: vi.fn(),
}));

import { usePermission } from "@/components/auth/hooks";
import { ScheduleContent } from "./ScheduleContent";
import { useMySchedule } from "./use-my-schedule";

const mockUsePermission = vi.mocked(usePermission);
const mockUseMySchedule = vi.mocked(useMySchedule);

describe("ScheduleContent", () => {
	it("renders permission denied message when user is not professional", () => {
		mockUsePermission.mockReturnValue({
			can: () => false,
		} as never);
		mockUseMySchedule.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);

		render(<ScheduleContent />);
		expect(
			screen.getByText(
				"Apenas profissionais podem configurar horários de atendimento.",
			),
		).toBeInTheDocument();
	});

	it("renders ScheduleEditor when user is professional", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);
		mockUseMySchedule.mockReturnValue({
			data: [{ id: "1", dayOfWeek: "MONDAY", startTime: "09:00" }],
			isLoading: false,
		} as never);

		render(<ScheduleContent />);
		expect(screen.getByTestId("schedule-editor")).toBeInTheDocument();
	});

	it("checks schedule:manage permission", () => {
		const can = vi.fn().mockReturnValue(true);
		mockUsePermission.mockReturnValue({ can } as never);
		mockUseMySchedule.mockReturnValue({
			data: [],
			isLoading: false,
		} as never);

		render(<ScheduleContent />);
		expect(can).toHaveBeenCalledWith("schedule:manage");
	});

	it("passes schedule data to ScheduleEditor", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);
		const mockSchedule = [{ id: "1", dayOfWeek: "MONDAY" }];
		mockUseMySchedule.mockReturnValue({
			data: mockSchedule,
			isLoading: false,
		} as never);

		render(<ScheduleContent />);
		expect(
			screen.getByText(`Schedule items: ${JSON.stringify(mockSchedule)}`),
		).toBeInTheDocument();
	});

	it("uses empty array as default when schedule data is undefined", () => {
		mockUsePermission.mockReturnValue({
			can: () => true,
		} as never);
		mockUseMySchedule.mockReturnValue({
			data: undefined,
			isLoading: false,
		} as never);

		render(<ScheduleContent />);
		expect(screen.getByText("Schedule items: []")).toBeInTheDocument();
	});
});
