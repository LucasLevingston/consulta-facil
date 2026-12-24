import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ProfessionalDetailsForm from "./ProfessionalDetailsForm";
import type { ProfessionalDetailsProps } from "./ProfessionalDetailsForm.types";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({ label, name }: Record<string, unknown>) => (
		<div data-testid={`field-${name}`}>{label}</div>
	),
	FormFieldType: {
		SELECT: "select",
		INPUT: "input",
		TEXTAREA: "textarea",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({ children }: Record<string, unknown>) => (
		<button type="submit">{children}</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: Record<string, unknown>) => <div>{children}</div>,
}));

vi.mock("./ProfessionalPersonalFields", () => ({
	ProfessionalPersonalFields: () => <div data-testid="personal-fields" />,
}));

vi.mock("./use-professional-details-form", () => ({
	useProfessionalDetailsForm: (_props: Record<string, unknown>) => ({
		form: {
			handleSubmit: (fn: (data: unknown) => void) => (e: React.FormEvent) => {
				e.preventDefault();
				fn({});
			},
		},
		selectedProfession: "medicine",
		professionOptions: [
			{ value: "medicine", label: "Medicina" },
			{ value: "nursing", label: "Enfermagem" },
		],
		specialtyOptions: [
			{ value: "cardio", label: "Cardiologia" },
			{ value: "ortho", label: "Ortopedia" },
		],
		onSubmit: vi.fn(),
		type: "create",
	}),
}));

describe("ProfessionalDetailsForm", () => {
	const defaultProps: ProfessionalDetailsProps = {
		professionalId: undefined,
	};

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders form without crashing", () => {
		const { container } = render(<ProfessionalDetailsForm {...defaultProps} />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});

	it("displays personal fields section", () => {
		render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(screen.getByTestId("personal-fields")).toBeInTheDocument();
	});

	it("displays professional information header", () => {
		render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(screen.getByText("Informações Profissionais")).toBeInTheDocument();
	});

	it("renders profession field", () => {
		render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(screen.getByTestId("field-profession")).toBeInTheDocument();
	});

	it("renders specialty field", () => {
		render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(screen.getByTestId("field-specialty")).toBeInTheDocument();
	});

	it("renders license number field", () => {
		render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(screen.getByTestId("field-licenseNumber")).toBeInTheDocument();
	});

	it("displays submit button with correct text for create", () => {
		render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(
			screen.getByRole("button", { name: /Enviar e Continuar/i }),
		).toBeInTheDocument();
	});

	it("displays form labels", () => {
		render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(screen.getByText("Profissão")).toBeInTheDocument();
		expect(screen.getByText("Especialidade")).toBeInTheDocument();
	});

	it("renders form with flex layout", () => {
		const { container } = render(<ProfessionalDetailsForm {...defaultProps} />);
		const form = container.querySelector("form");
		expect(form).toHaveClass("flex-1");
		expect(form).toHaveClass("space-y-12");
	});

	it("renders form without errors", () => {
		const { container } = render(<ProfessionalDetailsForm {...defaultProps} />);
		expect(container.querySelector("form")).toBeInTheDocument();
	});
});
