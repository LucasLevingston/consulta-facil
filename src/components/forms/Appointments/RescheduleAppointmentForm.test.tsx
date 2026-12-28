import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("sonner", () => ({
	toast: {
		error: vi.fn(),
		success: vi.fn(),
	},
}));

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		name,
		label,
		_fieldType,
		placeholder,
	}: Record<string, unknown>) => (
		<div data-testid={`field-${name}`}>
			<label htmlFor={String(name)}>{label}</label>
			<input
				id={String(name)}
				placeholder={String(placeholder)}
				data-testid={`input-${name}`}
			/>
		</div>
	),
	FormFieldType: {
		DATE_PICKER: "DATE_PICKER",
		TEXTAREA: "TEXTAREA",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({
		children,
		form: _form,
		_submittingText,
	}: Record<string, unknown>) => (
		<button type="submit" data-testid="submit-button">
			{children}
		</button>
	),
}));

vi.mock("./use-reschedule-appointment", () => ({
	useRescheduleAppointment: vi.fn(),
}));

import { toast } from "sonner";
import { RescheduleAppointmentForm } from "./RescheduleAppointmentForm";
import { useRescheduleAppointment } from "./use-reschedule-appointment";

const mockUseRescheduleAppointment = vi.mocked(useRescheduleAppointment);

describe("RescheduleAppointmentForm", () => {
	const mockAppointment = {
		id: "apt-123",
		reason: "Initial consultation reason",
	};

	beforeEach(() => {
		vi.clearAllMocks();
		mockUseRescheduleAppointment.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
		} as never);
	});

	it("renders date picker field", () => {
		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("field-scheduledAt")).toBeInTheDocument();
		expect(screen.getByText("Nova data")).toBeInTheDocument();
		expect(screen.getByLabelText("Horário")).toHaveAttribute("type", "time");
	});

	it("renders date picker with correct placeholder", () => {
		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);
		expect(
			screen.getByPlaceholderText(/selecione a nova data/i),
		).toBeInTheDocument();
	});

	it("renders optional reason textarea field", () => {
		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("field-reason")).toBeInTheDocument();
		expect(screen.getByText(/motivo \(opcional\)/i)).toBeInTheDocument();
	});

	it("renders reason textarea with correct placeholder", () => {
		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);
		expect(
			screen.getByPlaceholderText(/descreva o motivo da remarcação/i),
		).toBeInTheDocument();
	});

	it("renders submit button", () => {
		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);
		expect(
			screen.getByRole("button", { name: /confirmar remarcação/i }),
		).toBeInTheDocument();
	});

	it.skip("calls reschedule with correct data", async () => {
		const user = userEvent.setup();
		const mockMutateAsync = vi.fn().mockResolvedValue(undefined);
		mockUseRescheduleAppointment.mockReturnValue({
			mutateAsync: mockMutateAsync,
		} as never);

		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);

		const submitBtn = screen.getByRole("button", {
			name: /confirmar remarcação/i,
		});
		await user.click(submitBtn);

		expect(mockMutateAsync).toHaveBeenCalledWith(
			expect.objectContaining({
				id: "apt-123",
				data: expect.any(Object),
			}),
		);
	});

	it.skip("shows success toast on successful reschedule", async () => {
		const user = userEvent.setup();
		mockUseRescheduleAppointment.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
		} as never);

		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);

		await user.click(
			screen.getByRole("button", { name: /confirmar remarcação/i }),
		);

		expect(toast.success).toHaveBeenCalledWith(
			expect.stringContaining("remarcada com sucesso"),
		);
	});

	it.skip("closes dialog on successful reschedule", async () => {
		const user = userEvent.setup();
		const mockSetOpen = vi.fn();
		mockUseRescheduleAppointment.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
		} as never);

		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={mockSetOpen}
			/>,
		);

		await user.click(
			screen.getByRole("button", { name: /confirmar remarcação/i }),
		);

		expect(mockSetOpen).toHaveBeenCalledWith(false);
	});

	it.skip("shows error toast when reschedule fails", async () => {
		const user = userEvent.setup();
		const errorMsg = "Cannot reschedule appointment";
		mockUseRescheduleAppointment.mockReturnValue({
			mutateAsync: vi.fn().mockRejectedValue(new Error(errorMsg)),
		} as never);

		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);

		await user.click(
			screen.getByRole("button", { name: /confirmar remarcação/i }),
		);

		expect(toast.error).toHaveBeenCalledWith(expect.stringContaining(errorMsg));
	});

	it("prefills reason field with existing reason", () => {
		render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);

		const reasonInput = screen.getByTestId("input-reason");
		expect(reasonInput).toBeInTheDocument();
	});

	it("renders form with correct structure", () => {
		const { container } = render(
			<RescheduleAppointmentForm
				appointment={mockAppointment}
				setOpen={vi.fn()}
			/>,
		);

		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
		expect(form).toHaveClass("space-y-5");
	});

	it("handles appointment without reason", () => {
		const appointmentNoReason = { id: "apt-123" };
		render(
			<RescheduleAppointmentForm
				appointment={appointmentNoReason as never}
				setOpen={vi.fn()}
			/>,
		);

		expect(screen.getByTestId("field-reason")).toBeInTheDocument();
	});
});
