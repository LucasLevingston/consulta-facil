import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form">{children}</div>
	),
}));

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		name,
		_fieldType,
		label,
		placeholder,
	}: {
		name: string;
		fieldType: string;
		label?: string;
		placeholder?: string;
	}) => (
		<div data-testid={`field-${name}`}>
			<div>{label}</div>
			<textarea placeholder={placeholder} data-testid={`input-${name}`} />
		</div>
	),
	FormFieldType: {
		TEXTAREA: "TEXTAREA",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<button type="submit" className={className} data-testid="submit-button">
			{children}
		</button>
	),
}));

vi.mock("./use-cancel-appointment", () => ({
	useCancelAppointment: () => ({
		mutateAsync: vi.fn(),
		isPending: false,
	}),
}));

import type { AppointmentResponse } from "@/features/appointments";
import { CancelAppointmentForm } from "./CancelAppointmentForm";

describe("CancelAppointmentForm", () => {
	const mockSetOpen = vi.fn();
	const mockAppointment: AppointmentResponse = {
		id: "appt-1",
		professionalName: "Dr. Silva",
		appointmentAt: new Date().toISOString(),
		status: "SCHEDULED",
	} as unknown as AppointmentResponse;

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders form element", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		expect(screen.getByTestId("form")).toBeInTheDocument();
	});

	it("displays confirmation message with professional name", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		expect(
			screen.getByText(/Tem certeza que deseja cancelar a consulta com/),
		).toBeInTheDocument();
		expect(screen.getByText("Dr. Silva")).toBeInTheDocument();
	});

	it("displays fallback message when professional name is missing", () => {
		const appointmentNoName: AppointmentResponse = {
			...mockAppointment,
			professionalName: null,
		} as unknown as AppointmentResponse;

		render(
			<CancelAppointmentForm
				appointment={appointmentNoName}
				setOpen={mockSetOpen}
			/>,
		);
		expect(screen.getByText(/o profissional/)).toBeInTheDocument();
	});

	it("renders cancellation reason field", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		expect(screen.getByTestId("field-cancellationReason")).toBeInTheDocument();
	});

	it("renders cancel button with submit type", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		expect(screen.getByTestId("submit-button")).toBeInTheDocument();
	});

	it("renders button with destructive styling", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		const button = screen.getByTestId("submit-button");
		expect(button.className).toContain("bg-destructive");
	});

	it("renders confirmation button text", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		expect(screen.getByText("Confirmar cancelamento")).toBeInTheDocument();
	});

	it("renders form with space-y-6 class for spacing", () => {
		const { container } = render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		const form = container.querySelector("form");
		expect(form?.className).toContain("space-y-6");
	});

	it("displays reason label", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		expect(screen.getByText("Motivo do cancelamento")).toBeInTheDocument();
	});

	it("renders textarea with placeholder text", () => {
		render(
			<CancelAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);
		const textarea = screen.getByTestId("input-cancellationReason");
		expect(textarea).toHaveAttribute("placeholder", "Descreva o motivo...");
	});

	it("accepts different appointment IDs", () => {
		const appointment2: AppointmentResponse = {
			...mockAppointment,
			id: "appt-2",
			professionalName: "Dra. Santos",
		} as unknown as AppointmentResponse;

		render(
			<CancelAppointmentForm
				appointment={appointment2}
				setOpen={mockSetOpen}
			/>,
		);
		expect(screen.getByText("Dra. Santos")).toBeInTheDocument();
	});
});
