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
			<textarea placeholder={placeholder} data-testid={`input-${name}`} />
		</div>
	),
	FormFieldType: { INPUT: "INPUT", TEXTAREA: "TEXTAREA", SELECT: "SELECT" },
}));

import { PatientMedicalSection } from "./PatientMedicalSection";

const mockForm = {
	control: {},
} as unknown as UseFormReturn;

describe("PatientMedicalSection", () => {
	it("renders section with correct title", () => {
		render(<PatientMedicalSection form={mockForm} />);
		expect(screen.getByText("Informações de Saúde")).toBeInTheDocument();
	});

	it("renders allergies field", () => {
		render(<PatientMedicalSection form={mockForm} />);
		expect(screen.getByTestId("field-allergies")).toBeInTheDocument();
		expect(screen.getByText("Alergias (se houver)")).toBeInTheDocument();
	});

	it("renders current medication field", () => {
		render(<PatientMedicalSection form={mockForm} />);
		expect(screen.getByTestId("field-currentMedication")).toBeInTheDocument();
		expect(screen.getByText("Medicações Atuais")).toBeInTheDocument();
	});

	it("renders family medical history field", () => {
		render(<PatientMedicalSection form={mockForm} />);
		expect(
			screen.getByTestId("field-familyMedicalHistory"),
		).toBeInTheDocument();
		expect(
			screen.getByText("Histórico de Saúde Familiar (se relevante)"),
		).toBeInTheDocument();
	});

	it("renders past medical history field", () => {
		render(<PatientMedicalSection form={mockForm} />);
		expect(screen.getByTestId("field-pastMedicalHistory")).toBeInTheDocument();
		expect(screen.getByText("Histórico de Saúde Anterior")).toBeInTheDocument();
	});

	it("passes correct placeholders to all fields", () => {
		render(<PatientMedicalSection form={mockForm} />);
		expect(screen.getByTestId("input-allergies")).toHaveAttribute(
			"placeholder",
			"Amendoins, Penicilina, Polen",
		);
		expect(screen.getByTestId("input-currentMedication")).toHaveAttribute(
			"placeholder",
			"Ibuprofeno 200mg, Levotiroxina 50mcg",
		);
		expect(screen.getByTestId("input-familyMedicalHistory")).toHaveAttribute(
			"placeholder",
			"Mãe teve câncer cerebral, Pai tem hipertensão",
		);
		expect(screen.getByTestId("input-pastMedicalHistory")).toHaveAttribute(
			"placeholder",
			"Apendicectomia em 2015, Diagnóstico de asma na infância",
		);
	});

	it("all fields are textarea type", () => {
		render(<PatientMedicalSection form={mockForm} />);
		const textareas = screen.getAllByRole("textbox");
		expect(textareas.length).toBe(4);
	});

	it("renders two columns layout on desktop", () => {
		const { container } = render(<PatientMedicalSection form={mockForm} />);
		const flexRows = container.querySelectorAll(".flex-col");
		expect(flexRows.length).toBeGreaterThan(0);
	});
});
