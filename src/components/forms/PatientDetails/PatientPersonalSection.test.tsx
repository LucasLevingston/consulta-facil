import { render, screen } from "@testing-library/react";
import type { UseFormReturn } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		label,
		placeholder,
		name,
	}: {
		label: string;
		placeholder?: string;
		name: string;
	}) => (
		<div data-testid={`field-${name}`}>
			<div>{label}</div>
			<input placeholder={placeholder} data-testid={`input-${name}`} />
		</div>
	),
	FormFieldType: { INPUT: "INPUT", TEXTAREA: "TEXTAREA", SELECT: "SELECT" },
}));

vi.mock("./PatientPersonalTopColumns", () => ({
	PatientPersonalTopColumns: () => (
		<div data-testid="personal-top-columns">Top Columns</div>
	),
}));

import { PatientPersonalSection } from "./PatientPersonalSection";

const mockForm = {
	control: {},
} as unknown as UseFormReturn;

describe("PatientPersonalSection", () => {
	it("renders section with correct title", () => {
		render(<PatientPersonalSection form={mockForm} />);
		expect(screen.getByText("Informações Pessoais")).toBeInTheDocument();
	});

	it("renders PersonalTopColumns component", () => {
		render(<PatientPersonalSection form={mockForm} />);
		expect(screen.getByTestId("personal-top-columns")).toBeInTheDocument();
	});

	it("renders CPF field", () => {
		render(<PatientPersonalSection form={mockForm} />);
		expect(screen.getByTestId("field-cpf")).toBeInTheDocument();
		expect(screen.getByText("CPF")).toBeInTheDocument();
	});

	it("renders address and occupation fields", () => {
		render(<PatientPersonalSection form={mockForm} />);
		expect(screen.getByTestId("field-address")).toBeInTheDocument();
		expect(screen.getByText("Endereço")).toBeInTheDocument();
		expect(screen.getByTestId("field-occupation")).toBeInTheDocument();
		expect(screen.getByText("Ocupação")).toBeInTheDocument();
	});

	it("renders emergency contact fields", () => {
		render(<PatientPersonalSection form={mockForm} />);
		expect(
			screen.getByTestId("field-emergencyContactName"),
		).toBeInTheDocument();
		expect(
			screen.getByText("Nome do Contato de Emergência"),
		).toBeInTheDocument();
		expect(
			screen.getByTestId("field-emergencyContactNumber"),
		).toBeInTheDocument();
		expect(
			screen.getByText("Número do Contato de Emergência"),
		).toBeInTheDocument();
	});

	it("passes correct placeholders to form fields", () => {
		render(<PatientPersonalSection form={mockForm} />);
		expect(screen.getByTestId("input-cpf")).toHaveAttribute(
			"placeholder",
			"12345678900",
		);
		expect(screen.getByTestId("input-address")).toHaveAttribute(
			"placeholder",
			"Rua das Flores, 123, São Paulo, SP",
		);
		expect(screen.getByTestId("input-occupation")).toHaveAttribute(
			"placeholder",
			"Engenheiro de Software",
		);
	});
});
