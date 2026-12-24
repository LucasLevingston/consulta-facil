import { render, screen } from "@testing-library/react";
import type { UseFormReturn } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		name,
		label,
		placeholder,
		disabled,
	}: {
		name: string;
		label: string;
		placeholder?: string;
		disabled?: boolean;
		[key: string]: unknown;
	}) => (
		<div>
			<div>{label}</div>
			<input
				placeholder={placeholder}
				disabled={disabled}
				data-testid={`field-${name}`}
			/>
		</div>
	),
	FormFieldType: {
		SELECT: "SELECT",
		INPUT: "INPUT",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({
		children,
		isSubmitting,
	}: {
		children: React.ReactNode;
		isSubmitting?: boolean;
		[key: string]: unknown;
	}) => (
		<button type="submit" disabled={isSubmitting}>
			{isSubmitting ? "Enviando..." : children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { BecomeProfessionalFormContent } from "./BecomeProfessionalFormContent";

describe("BecomeProfessionalFormContent", () => {
	const mockForm = {
		handleSubmit: (_fn: unknown) => vi.fn(),
		control: {},
	} as unknown as UseFormReturn;

	const mockOnSubmit = vi.fn();

	it("renders form element", () => {
		const { container } = render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[
					{ value: "CARDIO", label: "Cardiologia" },
					{ value: "DERMATO", label: "Dermatologia" },
				]}
				selectedProfession="MEDICO"
				licenseHint="Ex: CRM/SP 123456"
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(container.querySelector("form")).toBeInTheDocument();
	});

	it("renders profession field label", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[{ value: "CARDIO", label: "Cardiologia" }]}
				selectedProfession="MEDICO"
				licenseHint="Ex: CRM/SP 123456"
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(screen.getByText("Profissão")).toBeInTheDocument();
	});

	it("renders specialty field label", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[{ value: "CARDIO", label: "Cardiologia" }]}
				selectedProfession="MEDICO"
				licenseHint="Ex: CRM/SP 123456"
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(screen.getByText("Especialidade")).toBeInTheDocument();
	});

	it("renders license number field label", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[{ value: "CARDIO", label: "Cardiologia" }]}
				selectedProfession="MEDICO"
				licenseHint="Ex: CRM/SP 123456"
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(screen.getByText("Número de registro")).toBeInTheDocument();
	});

	it("renders submit button with correct text when not pending", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[]}
				selectedProfession={undefined}
				licenseHint="Ex: CRM"
				onSubmit={mockOnSubmit}
			/>,
		);
		expect(screen.getByText("Enviar solicitação")).toBeInTheDocument();
	});

	it("disables specialty field when no profession selected", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[]}
				selectedProfession={undefined}
				licenseHint="Ex: CRM"
				onSubmit={mockOnSubmit}
			/>,
		);
		const specialtyField = screen.getByTestId("field-specialty");
		expect(specialtyField).toBeDisabled();
	});

	it("enables specialty field when profession selected", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[{ value: "CARDIO", label: "Cardiologia" }]}
				selectedProfession="MEDICO"
				licenseHint="Ex: CRM/SP 123456"
				onSubmit={mockOnSubmit}
			/>,
		);
		const specialtyField = screen.getByTestId("field-specialty");
		expect(specialtyField).not.toBeDisabled();
	});

	it("displays correct placeholder text for specialty when no profession", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[]}
				selectedProfession={undefined}
				licenseHint="Ex: CRM"
				onSubmit={mockOnSubmit}
			/>,
		);
		const specialtyField = screen.getByTestId("field-specialty");
		expect(specialtyField).toHaveAttribute(
			"placeholder",
			"Primeiro selecione a profissão",
		);
	});

	it("displays license hint placeholder", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={false}
				availableSpecialties={[]}
				selectedProfession={undefined}
				licenseHint="Ex: CRM/SP 123456"
				onSubmit={mockOnSubmit}
			/>,
		);
		const licenseField = screen.getByTestId("field-licenseNumber");
		expect(licenseField).toHaveAttribute("placeholder", "Ex: CRM/SP 123456");
	});

	it("disables submit button when pending", () => {
		render(
			<BecomeProfessionalFormContent
				form={mockForm}
				isPending={true}
				availableSpecialties={[]}
				selectedProfession={undefined}
				licenseHint="Ex: CRM"
				onSubmit={mockOnSubmit}
			/>,
		);
		const button = screen.getByRole("button", { name: /enviando/i });
		expect(button).toBeDisabled();
	});
});
