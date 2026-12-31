import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Check: () => <div data-testid="check-icon">Check</div>,
	AlertTriangle: () => <div data-testid="alert-icon">Alert</div>,
	Users: () => <div data-testid="users-icon">Users</div>,
}));

vi.mock("@/components/ui/alert", () => ({
	Alert: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="alert" className={className}>
			{children}
		</div>
	),
	AlertDescription: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="alert-description" className={className}>
			{children}
		</div>
	),
}));

vi.mock("./DatePickerField", () => ({
	DatePickerField: () => <div data-testid="date-picker-field">Date Picker</div>,
}));

vi.mock("./TimeSlotPicker", () => ({
	TimeSlotPicker: () => (
		<div data-testid="time-slot-picker">Time Slot Picker</div>
	),
}));

import type { UseAppointmentFormSetupReturn } from "@/components/forms/Appointments/use-appointment-form-setup";
import { DateTimeStep } from "./DateTimeStep";

describe("DateTimeStep", () => {
	const mockHook: UseAppointmentFormSetupReturn = {
		form: {
			control: {} as unknown,
			handleSubmit: vi.fn(),
			watch: vi.fn(),
			reset: vi.fn(),
			formState: { isSubmitting: false },
		} as unknown,
		selectedProfessional: undefined,
		scheduleLoading: false,
		scheduleError: false,
		availableSlots: [],
		bookedTimesForDate: [],
		isQueueMode: false,
		isDayDisabled: vi.fn(() => false),
		selectedDate: undefined,
		selectedTime: "",
		handleTimeSelect: vi.fn(),
		setSelectedTime: vi.fn(),
	};

	it("renders step number and title", () => {
		render(<DateTimeStep hook={mockHook} step={3} />);
		expect(screen.getByText("3")).toBeInTheDocument();
		expect(screen.getByText("Data e horário")).toBeInTheDocument();
	});

	it("renders date picker field", () => {
		render(<DateTimeStep hook={mockHook} step={3} />);
		expect(screen.getByTestId("date-picker-field")).toBeInTheDocument();
	});

	it("renders queue mode alert when isQueueMode is true", () => {
		const queueHook = {
			...mockHook,
			isQueueMode: true,
		};
		render(<DateTimeStep hook={queueHook} />);
		expect(screen.getByTestId("alert")).toBeInTheDocument();
		expect(
			screen.getByText(/Este profissional usa sistema de fila/),
		).toBeInTheDocument();
	});

	it("renders users icon in queue mode alert", () => {
		const queueHook = {
			...mockHook,
			isQueueMode: true,
		};
		render(<DateTimeStep hook={queueHook} />);
		expect(screen.getByTestId("users-icon")).toBeInTheDocument();
	});

	it("shows queue confirmation when date is selected in queue mode", () => {
		const selectedDate = new Date(2024, 0, 15);
		const queueHook = {
			...mockHook,
			isQueueMode: true,
			selectedDate,
		};
		render(<DateTimeStep hook={queueHook} />);
		expect(screen.getByTestId("check-icon")).toBeInTheDocument();
		expect(screen.getByText(/entrada na fila/)).toBeInTheDocument();
	});

	it("renders time slot picker in normal mode", () => {
		render(<DateTimeStep hook={mockHook} />);
		expect(screen.getByTestId("time-slot-picker")).toBeInTheDocument();
	});

	it("does not render queue alert in normal mode", () => {
		const normalHook = {
			...mockHook,
			isQueueMode: false,
		};
		render(<DateTimeStep hook={normalHook} />);
		const alerts = screen.queryAllByTestId("alert");
		expect(alerts.length).toBe(0);
	});

	it("uses default step number 3 when not provided", () => {
		render(<DateTimeStep hook={mockHook} />);
		expect(screen.getByText("3")).toBeInTheDocument();
	});

	it("uses custom step number when provided", () => {
		render(<DateTimeStep hook={mockHook} step={2} />);
		expect(screen.getByText("2")).toBeInTheDocument();
	});

	it("hides queue confirmation when no date is selected", () => {
		const queueHook = {
			...mockHook,
			isQueueMode: true,
			selectedDate: undefined,
		};
		render(<DateTimeStep hook={queueHook} />);
		expect(screen.queryByText(/entrada na fila/)).not.toBeInTheDocument();
	});

	it("mostra erro em vez de horários quando a agenda falha ao carregar", () => {
		const errorHook = {
			...mockHook,
			isQueueMode: false,
			scheduleError: true,
		};
		render(<DateTimeStep hook={errorHook} />);
		expect(
			screen.getByText(/Não foi possível carregar a agenda/),
		).toBeInTheDocument();
		expect(screen.queryByTestId("time-slot-picker")).not.toBeInTheDocument();
		expect(screen.queryByText(/sistema de fila/)).not.toBeInTheDocument();
	});
});
