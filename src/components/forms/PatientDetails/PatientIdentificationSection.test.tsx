import { render, screen } from "@testing-library/react";
import type { UseFormReturn } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		label,
		_placeholder: _p,
		name,
		selectOptions,
	}: {
		label: string;
		placeholder?: string;
		name: string;
		selectOptions?: { value: string; label: string }[];
	}) => (
		<div data-testid={`field-${name}`}>
			<div>{label}</div>
			{selectOptions?.map((option) => (
				<span key={option.value}>{option.label}</span>
			))}
		</div>
	),
	FormFieldType: { INPUT: "INPUT", TEXTAREA: "TEXTAREA", SELECT: "SELECT" },
}));

vi.mock("@/components/FileUploader", () => ({
	FileUploader: () => (
		<div data-testid="file-uploader">File Uploader Component</div>
	),
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (props: { field: unknown }) => React.ReactNode;
	}) => render({ field: {} }),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-label">{children}</div>
	),
}));

vi.mock("@/utils/constants/identification-types", () => ({
	IdentificationTypes: ["RG", "CNH", "Passport"],
}));

import { PatientIdentificationSection } from "./PatientIdentificationSection";

const mockForm = {
	control: {},
} as unknown as UseFormReturn;

describe("PatientIdentificationSection", () => {
	it("renders section with correct title", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(screen.getByText("Identificação e Verificação")).toBeInTheDocument();
	});

	it("renders identification document type select field", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(
			screen.getByTestId("field-identificationDocumentType"),
		).toBeInTheDocument();
		expect(screen.getByText("Tipo de Identificação")).toBeInTheDocument();
	});

	it("renders all identification types in select", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(screen.getByText("RG")).toBeInTheDocument();
		expect(screen.getByText("CNH")).toBeInTheDocument();
		expect(screen.getByText("Passport")).toBeInTheDocument();
	});

	it("renders file uploader for identification document", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(screen.getByTestId("file-uploader")).toBeInTheDocument();
	});

	it("renders document label for identification upload", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(
			screen.getByText("Cópia Escaneada do Documento de Identificação"),
		).toBeInTheDocument();
	});

	it("renders form control wrapper", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(screen.getByTestId("form-control")).toBeInTheDocument();
	});

	it("renders form item wrapper", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(screen.getByTestId("form-item")).toBeInTheDocument();
	});

	it("renders form label", () => {
		render(<PatientIdentificationSection form={mockForm} />);
		expect(screen.getByTestId("form-label")).toBeInTheDocument();
	});
});
