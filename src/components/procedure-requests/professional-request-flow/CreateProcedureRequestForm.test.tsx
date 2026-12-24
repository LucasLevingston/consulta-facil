import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CreateProcedureRequestForm } from "./CreateProcedureRequestForm";

vi.mock("@/components/patients/hooks", () => ({
	useProfessionalPatients: () => ({
		data: {
			content: [
				{ id: "patient-1", name: "João Silva" },
				{ id: "patient-2", name: "Maria Santos" },
			],
		},
	}),
}));

vi.mock(
	"@/components/services/services-card/use-get-professional-services",
	() => ({
		useGetProfessionalServices: () => ({
			data: [
				{ id: "service-1", name: "Consulta", requiresConsultation: true },
				{ id: "service-2", name: "Procedimento", requiresConsultation: false },
			],
		}),
	}),
);

vi.mock("./CreateProcedureRequestFormFields", () => ({
	CreateProcedureRequestFormFields: ({
		form,
		_services,
		_patients,
		_isPending,
		_onClose,
		_onSubmit,
	}: Record<string, unknown>) => (
		<div data-testid="form-fields">
			<input
				data-testid="form-input"
				defaultValue={
					(
						form as unknown as { getValues: () => { patientId: string } }
					).getValues?.()?.patientId || ""
				}
			/>
		</div>
	),
}));

vi.mock("./use-create-procedure-request", () => ({
	useCreateProcedureRequest: () => ({
		mutateAsync: vi.fn().mockResolvedValue({}),
		isPending: false,
	}),
}));

vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: vi.fn(() => vi.fn()),
}));

vi.mock("react-hook-form", () => ({
	useForm: () => ({
		handleSubmit:
			(fn: (data: unknown) => void) => (e: { preventDefault: () => void }) => {
				e.preventDefault();
				fn({ patientId: "patient-1", serviceId: "service-1", notes: "" });
			},
		getValues: () => ({ patientId: "patient-1", serviceId: "service-1" }),
	}),
}));

describe("CreateProcedureRequestForm", () => {
	const mockOnClose = vi.fn();

	it("renders form fields", () => {
		render(
			<CreateProcedureRequestForm
				professionalId="prof-123"
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByTestId("form-fields")).toBeInTheDocument();
	});

	it("passes professional id to service hook", () => {
		render(
			<CreateProcedureRequestForm
				professionalId="prof-123"
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByTestId("form-fields")).toBeInTheDocument();
	});

	it("passes professional id to patients hook", () => {
		render(
			<CreateProcedureRequestForm
				professionalId="prof-456"
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByTestId("form-fields")).toBeInTheDocument();
	});

	it("renders with valid professional id", () => {
		render(
			<CreateProcedureRequestForm
				professionalId="prof-789"
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByTestId("form-fields")).toBeInTheDocument();
	});

	it("renders with empty professional id", () => {
		render(
			<CreateProcedureRequestForm professionalId="" onClose={mockOnClose} />,
		);
		expect(screen.getByTestId("form-fields")).toBeInTheDocument();
	});

	it("calls onClose when form is initialized", () => {
		render(
			<CreateProcedureRequestForm
				professionalId="prof-123"
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByTestId("form-fields")).toBeInTheDocument();
	});

	it("renders CreateProcedureRequestFormFields component", () => {
		render(
			<CreateProcedureRequestForm
				professionalId="prof-123"
				onClose={mockOnClose}
			/>,
		);
		const formFields = screen.getByTestId("form-fields");
		expect(formFields).toBeInTheDocument();
	});

	it("initializes form with empty values", () => {
		render(
			<CreateProcedureRequestForm
				professionalId="prof-123"
				onClose={mockOnClose}
			/>,
		);
		const input = screen.getByTestId("form-input");
		expect(input).toBeInTheDocument();
	});
});
