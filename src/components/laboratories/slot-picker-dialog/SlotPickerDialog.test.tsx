import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const { scheduleExamMutate, useAvailableSlotsMock, useScheduleExamMock } =
	vi.hoisted(() => ({
		scheduleExamMutate: vi.fn(),
		useAvailableSlotsMock: vi.fn(() => ({
			data: ["09:00", "10:00", "14:00"],
			isLoading: false,
		})),
		useScheduleExamMock: vi.fn(() => ({
			mutateAsync: scheduleExamMutate,
			isPending: false,
		})),
	}));

vi.mock("./use-available-slots", () => ({
	useAvailableSlots: useAvailableSlotsMock,
}));

vi.mock("./use-schedule-exam", () => ({
	useScheduleExam: useScheduleExamMock,
}));

vi.mock("sonner", () => ({
	toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("./SlotDatePicker", () => ({
	SlotDatePicker: ({
		selectedDate,
		onSelect,
	}: {
		selectedDate: Date | undefined;
		onSelect: (d: Date) => void;
	}) => (
		<button
			type="button"
			onClick={() => {
				const date = new Date(2026, 0, 15); // local midnight — format() gives "2026-01-15"
				onSelect(date);
			}}
			data-testid="slot-date-picker"
		>
			{selectedDate ? "Date selected" : "Select date"}
		</button>
	),
}));

vi.mock("./SlotTimePicker", () => ({
	SlotTimePicker: ({
		selectedTime,
		onSelect,
	}: {
		slots: string[];
		slotsLoading: boolean;
		selectedTime: string | null;
		onSelect: (t: string) => void;
	}) => (
		<button
			type="button"
			onClick={() => onSelect("09:00")}
			data-testid="slot-time-picker"
		>
			{selectedTime ? "Time selected" : "Select time"}
		</button>
	),
}));

vi.mock("./SlotConfirmation", () => ({
	SlotConfirmation: ({
		isPending,
		onConfirm,
	}: {
		selectedDate: Date;
		selectedTime: string;
		isPending: boolean;
		onConfirm: () => void;
	}) => (
		<button
			type="button"
			onClick={onConfirm}
			disabled={isPending}
			data-testid="slot-confirmation"
		>
			{isPending ? "Confirmando..." : "Confirmar"}
		</button>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) =>
		open ? <div data-testid="dialog-open">{children}</div> : null,
	DialogContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="dialog-content">{children}</div>
	),
	DialogHeader: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	DialogTitle: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: () => <div data-testid="separator" />,
}));

import { toast } from "sonner";
import { SlotPickerDialog } from "./SlotPickerDialog";

const lab = {
	id: "lab-1",
	name: "Laboratório ABC",
	address: "Rua A, 123",
	city: "São Paulo",
};

describe("SlotPickerDialog", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		scheduleExamMutate.mockResolvedValue(undefined);
	});

	it("renders dialog when open is true", () => {
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("dialog-open")).toBeInTheDocument();
	});

	it("displays lab name and location in title", () => {
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.getByText("Laboratório ABC")).toBeInTheDocument();
		expect(screen.getByText(/São Paulo/)).toBeInTheDocument();
	});

	it("renders SlotDatePicker component", () => {
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("slot-date-picker")).toBeInTheDocument();
	});

	it("renders SlotTimePicker only after date is selected", async () => {
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.queryByTestId("slot-time-picker")).not.toBeInTheDocument();
		await userEvent.click(screen.getByTestId("slot-date-picker"));
		expect(screen.getByTestId("slot-time-picker")).toBeInTheDocument();
	});

	it("renders SlotConfirmation only after both date and time are selected", async () => {
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		expect(screen.queryByTestId("slot-confirmation")).not.toBeInTheDocument();
		await userEvent.click(screen.getByTestId("slot-date-picker"));
		await userEvent.click(screen.getByTestId("slot-time-picker"));
		expect(screen.getByTestId("slot-confirmation")).toBeInTheDocument();
	});

	it("schedules exam with correct data when confirmed", async () => {
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		await userEvent.click(screen.getByTestId("slot-date-picker"));
		await userEvent.click(screen.getByTestId("slot-time-picker"));
		await userEvent.click(screen.getByTestId("slot-confirmation"));
		expect(scheduleExamMutate).toHaveBeenCalledWith({
			examRequestId: "exam-1",
			examLabId: "lab-1",
			scheduledDate: "2026-01-15",
			scheduledTime: "09:00",
		});
	});

	it("shows success toast when exam is scheduled successfully", async () => {
		scheduleExamMutate.mockResolvedValue(undefined);
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		await userEvent.click(screen.getByTestId("slot-date-picker"));
		await userEvent.click(screen.getByTestId("slot-time-picker"));
		await userEvent.click(screen.getByTestId("slot-confirmation"));
		expect(toast.success).toHaveBeenCalledWith("Exame agendado com sucesso!");
	});

	it("calls onClose after successful scheduling", async () => {
		const onClose = vi.fn();
		scheduleExamMutate.mockResolvedValue(undefined);
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={onClose}
			/>,
		);
		await userEvent.click(screen.getByTestId("slot-date-picker"));
		await userEvent.click(screen.getByTestId("slot-time-picker"));
		await userEvent.click(screen.getByTestId("slot-confirmation"));
		expect(onClose).toHaveBeenCalled();
	});

	it("shows error toast when scheduling fails", async () => {
		const error = new Error("Schedule failed");
		scheduleExamMutate.mockRejectedValue(error);
		render(
			<SlotPickerDialog
				lab={lab}
				examRequestId="exam-1"
				open={true}
				onClose={vi.fn()}
			/>,
		);
		await userEvent.click(screen.getByTestId("slot-date-picker"));
		await userEvent.click(screen.getByTestId("slot-time-picker"));
		await userEvent.click(screen.getByTestId("slot-confirmation"));
		expect(toast.error).toHaveBeenCalledWith(
			"Erro ao agendar exame. Tente novamente.",
		);
	});
});
