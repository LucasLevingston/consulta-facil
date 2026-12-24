import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const { useAppointmentFormSetupMock } = vi.hoisted(() => ({
	useAppointmentFormSetupMock: vi.fn(() => ({
		form: {
			handleSubmit:
				(fn: (data: unknown) => void) => async (e: React.FormEvent) => {
					e.preventDefault();
					await fn({});
				},
			control: {},
		},
		selectedProfessional: {
			id: "prof-1",
			name: "Dr. Silva",
			consultationPrice: 150,
		},
		selectedServiceId: "svc-1",
		setSelectedServiceId: vi.fn(),
		isQueueMode: false,
		selectedDate: null,
		selectedTime: null,
		onSubmit: vi.fn(),
		isPending: false,
	})),
}));

vi.mock("./use-appointment-form-setup", () => ({
	useAppointmentFormSetup: useAppointmentFormSetupMock,
}));

vi.mock("./AppointmentCancelStep", () => ({
	AppointmentCancelStep: vi.fn(() => <div data-testid="cancel-step" />),
}));

vi.mock("./ServiceSelector", () => ({
	ServiceSelector: vi.fn(() => <div data-testid="service-selector" />),
}));

vi.mock("./steps/DateTimeStep", () => ({
	DateTimeStep: vi.fn(() => <div data-testid="datetime-step" />),
}));

vi.mock("./steps/DetailsStep", () => ({
	DetailsStep: vi.fn(() => <div data-testid="details-step" />),
}));

vi.mock("./steps/ModalityStep", () => ({
	ModalityStep: vi.fn(() => <div data-testid="modality-step" />),
}));

vi.mock("./steps/ProfessionalStep", () => ({
	ProfessionalStep: vi.fn(() => <div data-testid="professional-step" />),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		type,
		onClick,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		type?: "button" | "submit";
		onClick?: () => void;
	}) => (
		<button type={type} disabled={disabled} onClick={onClick}>
			{children}
		</button>
	),
}));

import { AppointmentForm } from "./AppointmentForm";

describe("AppointmentForm", () => {
	it("renders cancel step when type is cancel", () => {
		useAppointmentFormSetupMock.mockReturnValue({
			form: { handleSubmit: vi.fn(), control: {} },
			selectedProfessional: null,
			selectedServiceId: null,
			setSelectedServiceId: vi.fn(),
			isQueueMode: false,
			selectedDate: null,
			selectedTime: null,
			onSubmit: vi.fn(),
			isPending: false,
		});
		render(
			<AppointmentForm
				type="cancel"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		expect(screen.getByTestId("cancel-step")).toBeInTheDocument();
	});

	it("renders ProfessionalStep for create type", () => {
		render(
			<AppointmentForm
				type="create"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		expect(screen.getByTestId("professional-step")).toBeInTheDocument();
	});

	it("renders DateTimeStep with correct step number", () => {
		render(
			<AppointmentForm
				type="create"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		expect(screen.getByTestId("datetime-step")).toBeInTheDocument();
	});

	it("renders ModalityStep and DetailsStep", () => {
		render(
			<AppointmentForm
				type="create"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		expect(screen.getByTestId("modality-step")).toBeInTheDocument();
		expect(screen.getByTestId("details-step")).toBeInTheDocument();
	});

	it("displays submit button with Agendar Consulta text for schedule type", () => {
		render(
			<AppointmentForm
				type="schedule"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		expect(screen.getByText("Agendar Consulta")).toBeInTheDocument();
	});

	it("displays submit button with Confirmar Agendamento text for create type", () => {
		render(
			<AppointmentForm
				type="create"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		expect(screen.getByText("Confirmar Agendamento")).toBeInTheDocument();
	});

	it("disables submit button when isPending is true", () => {
		useAppointmentFormSetupMock.mockReturnValue({
			form: {
				handleSubmit:
					(fn: (data: unknown) => void) => async (e: React.FormEvent) => {
						e.preventDefault();
						await fn({});
					},
				control: {},
			},
			selectedProfessional: {
				id: "prof-1",
				name: "Dr. Silva",
				consultationPrice: 150,
			},
			selectedServiceId: "svc-1",
			setSelectedServiceId: vi.fn(),
			isQueueMode: false,
			selectedDate: null,
			selectedTime: null,
			onSubmit: vi.fn(),
			isPending: true,
		});
		render(
			<AppointmentForm
				type="create"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		const submitBtn = screen.getByRole("button", { name: /agendando/i });
		expect(submitBtn).toBeDisabled();
	});

	it("renders form with appointment-form data-testid", () => {
		const { container } = render(
			<AppointmentForm
				type="create"
				appointment={null}
				setOpen={vi.fn()}
				voicePreset={undefined}
			/>,
		);
		expect(
			container.querySelector('[data-testid="appointment-form"]'),
		).toBeInTheDocument();
	});
});
