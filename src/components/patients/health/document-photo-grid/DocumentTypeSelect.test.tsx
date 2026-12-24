import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/select", () => ({
	Select: ({
		value,
		_onValueChange,
		children,
	}: {
		value: string;
		_onValueChange: (v: string) => void;
		children: React.ReactNode;
	}) => (
		<div data-testid="select" data-value={value}>
			{children}
		</div>
	),
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<button data-testid="select-trigger" type="button">
			{children}
		</button>
	),
	SelectValue: () => null,
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select-content">{children}</div>
	),
	SelectItem: ({
		value,
		children,
	}: {
		value: string;
		children: React.ReactNode;
	}) => (
		<div data-testid={`select-item-${value}`} data-value={value}>
			{children}
		</div>
	),
}));

vi.mock("@/features/patients", () => ({
	DOCUMENT_TYPE_LABELS: {
		CPF: "CPF",
		RG: "RG",
		CNH: "CNH",
		PASSPORT: "Passaporte",
	},
	documentTypeSchema: {
		parse: (v: string) => v,
	},
}));

import { DocumentTypeSelect } from "./DocumentTypeSelect";

describe("DocumentTypeSelect", () => {
	it("renders with initial value", () => {
		const mockOnChange = vi.fn();
		render(<DocumentTypeSelect value="CPF" onChange={mockOnChange} />);
		expect(screen.getByTestId("select")).toHaveAttribute("data-value", "CPF");
	});

	it("renders all document type options", () => {
		const mockOnChange = vi.fn();
		render(<DocumentTypeSelect value="CPF" onChange={mockOnChange} />);
		expect(screen.getByTestId("select-item-CPF")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-RG")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-CNH")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-PASSPORT")).toBeInTheDocument();
	});

	it("renders document type labels", () => {
		const mockOnChange = vi.fn();
		render(<DocumentTypeSelect value="CPF" onChange={mockOnChange} />);
		expect(screen.getByText("CPF")).toBeInTheDocument();
		expect(screen.getByText("RG")).toBeInTheDocument();
		expect(screen.getByText("CNH")).toBeInTheDocument();
		expect(screen.getByText("Passaporte")).toBeInTheDocument();
	});

	it("renders trigger button", () => {
		const mockOnChange = vi.fn();
		render(<DocumentTypeSelect value="RG" onChange={mockOnChange} />);
		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
	});

	it("renders select content", () => {
		const mockOnChange = vi.fn();
		render(<DocumentTypeSelect value="CNH" onChange={mockOnChange} />);
		expect(screen.getByTestId("select-content")).toBeInTheDocument();
	});
});
