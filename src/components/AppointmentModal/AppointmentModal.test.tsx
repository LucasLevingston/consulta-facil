import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppointmentModal } from "./AppointmentModal";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, onClick, ...props }: Record<string, unknown>) => (
		<button type="button" onClick={onClick as () => void} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/dialog", () => ({
	Dialog: ({ children, open, _onOpenChange }: Record<string, unknown>) => (
		<div data-testid="dialog" data-open={open}>
			{children}
		</div>
	),
	DialogTrigger: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	DialogContent: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	DialogHeader: ({ children, ...props }: Record<string, unknown>) => (
		<div {...props}>{children}</div>
	),
	DialogTitle: ({ children }: Record<string, unknown>) => <h2>{children}</h2>,
	DialogDescription: ({ children }: Record<string, unknown>) => (
		<p>{children}</p>
	),
}));

vi.mock("@/components/forms/Appointments/AppointmentForm", () => ({
	AppointmentForm: ({ type }: Record<string, unknown>) => (
		<div data-testid="appointment-form">{`Form for ${type}`}</div>
	),
}));

vi.mock("@/components/forms/Appointments/CancelAppointmentForm", () => ({
	CancelAppointmentForm: () => <div data-testid="cancel-form">Cancel Form</div>,
}));

describe("AppointmentModal", () => {
	it("renders trigger button with schedule text", () => {
		render(
			<AppointmentModal
				type="schedule"
				title="Agendar"
				description="Agende sua consulta"
			/>,
		);
		expect(screen.getAllByText("Agendar").length).toBeGreaterThan(0);
	});

	it("renders trigger button with cancel text", () => {
		render(
			<AppointmentModal
				type="cancel"
				title="Cancelar"
				description="Cancelar consulta"
			/>,
		);
		expect(screen.getAllByText("Cancelar").length).toBeGreaterThan(0);
	});

	it("renders dialog with title and description", () => {
		render(
			<AppointmentModal
				type="schedule"
				title="Agendar Consulta"
				description="Escolha a data e hora"
			/>,
		);
		expect(screen.getByText("Agendar Consulta")).toBeInTheDocument();
		expect(screen.getByText("Escolha a data e hora")).toBeInTheDocument();
	});

	it("displays AppointmentForm for schedule type", () => {
		render(
			<AppointmentModal type="schedule" title="Agendar" description="Desc" />,
		);
		expect(screen.getByTestId("appointment-form")).toBeInTheDocument();
	});

	it("displays CancelAppointmentForm for cancel type with appointment", () => {
		const mockAppointment = {
			id: "123",
			status: "CONFIRMED",
		} as never;
		render(
			<AppointmentModal
				type="cancel"
				title="Cancelar"
				description="Desc"
				appointment={mockAppointment}
			/>,
		);
		expect(screen.getByTestId("cancel-form")).toBeInTheDocument();
	});

	it("renders trigger button with green style for schedule", () => {
		render(
			<AppointmentModal type="schedule" title="Agendar" description="Desc" />,
		);
		const button = screen.getByRole("button", {
			name: "Agendar",
		}) as HTMLButtonElement;
		expect(button).toHaveClass("text-green-500");
	});

	it("renders trigger button with destructive style for cancel", () => {
		render(
			<AppointmentModal type="cancel" title="Cancelar" description="Desc" />,
		);
		const button = screen.getByRole("button", {
			name: "Cancelar",
		}) as HTMLButtonElement;
		expect(button).toHaveClass("text-destructive");
	});

	it("passes type prop to AppointmentForm", () => {
		render(
			<AppointmentModal type="schedule" title="Agendar" description="Desc" />,
		);
		expect(screen.getByText("Form for schedule")).toBeInTheDocument();
	});
});
