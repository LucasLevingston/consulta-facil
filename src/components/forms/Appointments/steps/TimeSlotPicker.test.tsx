import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Check: () => null,
	Clock: () => null,
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (..._args: unknown[]) => "",
}));

import type { TimeSlot } from "@/lib/types/time-slot";
import { TimeSlotPicker } from "./TimeSlotPicker";

describe("TimeSlotPicker", () => {
	const mockTimeSlot: TimeSlot = {
		label: "09:00",
		startTime: "2026-01-15T09:00:00Z",
		endTime: "2026-01-15T09:30:00Z",
	};

	const baseProps = {
		selectedProfessional: {
			id: "prof-1",
			name: "Dr. João",
			specialties: [],
			availableSchedules: [],
		},
		scheduleLoading: false,
		availableSlots: [mockTimeSlot],
		bookedTimesForDate: new Set<string>(),
		selectedDate: new Date("2026-01-15"),
		selectedTime: "",
		onTimeSelect: vi.fn(),
		busySlotsLoading: false,
		busySlotsError: false,
	};

	it("renders the time slot picker header", () => {
		render(<TimeSlotPicker {...baseProps} />);
		expect(screen.getByText("Horário disponível")).toBeInTheDocument();
	});

	it("displays message when no professional is selected", () => {
		const props = {
			...baseProps,
			selectedProfessional: undefined,
		};
		render(<TimeSlotPicker {...props} />);
		expect(
			screen.getByText(
				"Selecione um profissional para ver os horários disponíveis.",
			),
		).toBeInTheDocument();
	});

	it("displays loading message when schedule is loading", () => {
		const props = {
			...baseProps,
			scheduleLoading: true,
		};
		render(<TimeSlotPicker {...props} />);
		expect(screen.getByText("Carregando horários...")).toBeInTheDocument();
	});

	it("renders available time slots and calls onTimeSelect when clicked", async () => {
		const user = userEvent.setup();
		render(<TimeSlotPicker {...baseProps} />);
		const button = screen.getByRole("button", { name: "09:00" });
		await user.click(button);
		expect(baseProps.onTimeSelect).toHaveBeenCalledWith(mockTimeSlot);
	});

	it("displays confirmation message when time is selected", () => {
		const props = {
			...baseProps,
			selectedTime: "09:00",
		};
		render(<TimeSlotPicker {...props} />);
		expect(screen.getByText(/às 09:00/)).toBeInTheDocument();
	});

	it("desabilita todos os horários enquanto a disponibilidade carrega", () => {
		render(<TimeSlotPicker {...baseProps} busySlotsLoading />);
		expect(screen.getByRole("button", { name: "09:00" })).toBeDisabled();
	});

	it("mostra erro e desabilita os horários quando a disponibilidade falha", () => {
		const onTimeSelect = vi.fn();
		render(
			<TimeSlotPicker
				{...baseProps}
				busySlotsError
				onTimeSelect={onTimeSelect}
			/>,
		);
		expect(screen.getByRole("alert")).toHaveTextContent(
			"Não foi possível carregar a disponibilidade",
		);
		expect(screen.getByRole("button", { name: "09:00" })).toBeDisabled();
	});
});
