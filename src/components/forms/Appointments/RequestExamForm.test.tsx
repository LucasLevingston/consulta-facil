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
		SELECT: "SELECT",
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

vi.mock("./use-create-exam-request", () => ({
	useCreateExamRequest: vi.fn(),
}));

vi.mock("@/utils/constants/exam-types", () => ({
	EXAM_TYPE_LABELS: { BLOOD_TEST: "Exame de Sangue", XRAY: "Raio-X" },
	EXAM_TYPE_OPTIONS: [
		{ value: "HEMOGRAMA_COMPLETO", label: "Hemograma Completo" },
		{ value: "GLICEMIA_JEJUM", label: "Glicemia em Jejum" },
	],
}));

import { toast } from "sonner";
import { RequestExamForm } from "./RequestExamForm";
import { useCreateExamRequest } from "./use-create-exam-request";

const mockUseCreateExamRequest = vi.mocked(useCreateExamRequest);

describe("RequestExamForm", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseCreateExamRequest.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
		} as never);
	});

	it("renders trigger button when form is closed", () => {
		render(<RequestExamForm appointmentId="apt-123" />);
		expect(
			screen.getByRole("button", { name: /solicitar exame/i }),
		).toBeInTheDocument();
	});

	it("opens form when button is clicked", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		const triggerBtn = screen.getByRole("button", { name: /solicitar exame/i });
		await user.click(triggerBtn);

		expect(screen.getByTestId("field-examName")).toBeInTheDocument();
	});

	it("renders exam name select field", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));

		expect(screen.getByTestId("field-examName")).toBeInTheDocument();
		expect(screen.getByText(/nome do exame/i)).toBeInTheDocument();
	});

	it("renders exam name select with correct placeholder", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));

		expect(
			screen.getByPlaceholderText(/selecione o exame/i),
		).toBeInTheDocument();
	});

	it("renders optional instructions textarea field", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));

		expect(screen.getByTestId("field-instructions")).toBeInTheDocument();
		expect(screen.getByText(/instruções \(opcional\)/i)).toBeInTheDocument();
	});

	it("renders instructions textarea with correct placeholder", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));

		expect(
			screen.getByPlaceholderText(/em jejum por 8 horas/i),
		).toBeInTheDocument();
	});

	it("renders submit and cancel buttons when form is open", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));

		expect(
			screen.getByRole("button", { name: /solicitar$/i }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: /cancelar/i }),
		).toBeInTheDocument();
	});

	it("closes form when cancel button is clicked", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));
		expect(screen.getByTestId("field-examName")).toBeInTheDocument();

		const cancelBtn = screen.getByRole("button", { name: /cancelar/i });
		await user.click(cancelBtn);

		expect(
			screen.getByRole("button", { name: /solicitar exame/i }),
		).toBeInTheDocument();
	});

	it("calls create with correct appointment ID", async () => {
		const user = userEvent.setup();
		const mockMutateAsync = vi.fn().mockResolvedValue(undefined);
		mockUseCreateExamRequest.mockReturnValue({
			mutateAsync: mockMutateAsync,
		} as never);

		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));
		expect(mockUseCreateExamRequest).toHaveBeenCalledWith("apt-123");
	});

	it.skip("shows success toast on successful submission", async () => {
		const user = userEvent.setup();
		mockUseCreateExamRequest.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
		} as never);

		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));
		await user.click(screen.getByRole("button", { name: /solicitar$/i }));

		expect(toast.success).toHaveBeenCalledWith(
			expect.stringContaining("Solicitação de exame criada"),
		);
	});

	it.skip("closes form on successful submission", async () => {
		const user = userEvent.setup();
		mockUseCreateExamRequest.mockReturnValue({
			mutateAsync: vi.fn().mockResolvedValue(undefined),
		} as never);

		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));
		await user.click(screen.getByRole("button", { name: /solicitar$/i }));

		expect(
			screen.getByRole("button", { name: /solicitar exame/i }),
		).toBeInTheDocument();
	});

	it.skip("shows error toast on failed submission", async () => {
		const user = userEvent.setup();
		mockUseCreateExamRequest.mockReturnValue({
			mutateAsync: vi.fn().mockRejectedValue(new Error("API error")),
		} as never);

		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));
		await user.click(screen.getByRole("button", { name: /solicitar$/i }));

		expect(toast.error).toHaveBeenCalledWith(
			expect.stringContaining("Erro ao solicitar exame"),
		);
	});

	it("renders form inside form tag with correct spacing", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));

		const form = screen
			.getByRole("button", { name: /solicitar$/i })
			.closest("form");
		expect(form).toHaveClass("space-y-4");
	});

	it("renders trigger button with correct styling", () => {
		render(<RequestExamForm appointmentId="apt-123" />);

		const triggerBtn = screen.getByRole("button", { name: /solicitar exame/i });
		expect(triggerBtn).toHaveClass("gap-2");
	});

	it("renders both submit button variants correctly", async () => {
		const user = userEvent.setup();
		render(<RequestExamForm appointmentId="apt-123" />);

		await user.click(screen.getByRole("button", { name: /solicitar exame/i }));

		const submitBtn = screen.getByRole("button", { name: /solicitar$/i });
		const cancelBtn = screen.getByRole("button", { name: /cancelar/i });

		expect(submitBtn).toBeInTheDocument();
		expect(cancelBtn).toBeInTheDocument();
	});
});
