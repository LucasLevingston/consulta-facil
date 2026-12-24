import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/utils/constants/gender-labels", () => ({
	GENDER_LABELS: {
		MALE: "Masculino",
		FEMALE: "Feminino",
		OTHER: "Outro",
	},
}));

vi.mock("./RelationshipField", () => ({
	RelationshipField: () => (
		<div data-testid="relationship-field">RelationshipField Mock</div>
	),
}));

vi.mock("@/components/ui/form", () => ({
	FormField: ({ render: _render }: Record<string, unknown>) => (
		<div data-testid="form-field">{_render({ field: {} })}</div>
	),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => <div />,
}));

vi.mock("@/components/ui/input", () => ({
	Input: (props: Record<string, unknown>) => (
		<input {...(props as unknown as object)} />
	),
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectItem: ({
		_children,
		value,
	}: {
		children: React.ReactNode;
		value: string;
	}) => <div>{value}</div>,
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectValue: ({ placeholder }: { placeholder: string }) => (
		<span>{placeholder}</span>
	),
}));

import { DependentFormFields } from "./DependentFormFields";

describe("DependentFormFields", () => {
	it("renders multiple form fields", () => {
		const mockControl = {} as never;
		const { container } = render(<DependentFormFields control={mockControl} />);
		const fields = container.querySelectorAll("[data-testid='form-field']");
		expect(fields.length).toBeGreaterThanOrEqual(4);
	});

	it("renders relationship field component", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		expect(screen.getByTestId("relationship-field")).toBeInTheDocument();
	});

	it("renders name label", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		expect(screen.getByText(/nome/i)).toBeInTheDocument();
	});

	it("renders CPF label with optional marker", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		const cpfLabel = screen.getByText(/cpf/i);
		expect(cpfLabel).toBeInTheDocument();
		expect(cpfLabel).toHaveTextContent(/opcional/i);
	});

	it("renders birth date label with optional marker", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		const birthDateLabel = screen.getByText(/data de nascimento/i);
		expect(birthDateLabel).toBeInTheDocument();
		expect(birthDateLabel).toHaveTextContent(/opcional/i);
	});

	it("renders gender label with optional marker", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		const genderLabel = screen.getByText(/gênero/i);
		expect(genderLabel).toBeInTheDocument();
		expect(genderLabel).toHaveTextContent(/opcional/i);
	});

	it("renders form items for each field", () => {
		const mockControl = {} as never;
		const { container } = render(<DependentFormFields control={mockControl} />);
		const items = container.querySelectorAll("[data-testid='form-item']");
		expect(items.length).toBeGreaterThan(0);
	});

	it("contains name placeholder text", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		expect(screen.getByPlaceholderText(/nome completo/i)).toBeInTheDocument();
	});

	it("contains CPF placeholder text", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		expect(
			screen.getByPlaceholderText(/000\.000\.000-00/i),
		).toBeInTheDocument();
	});

	it("contains birth date input with date type", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		const dateInputs = screen.getAllByDisplayValue("");
		const hasDateInput = dateInputs.some(
			(input) => input.getAttribute("type") === "date",
		);
		expect(hasDateInput).toBe(true);
	});

	it("renders select for gender with placeholder", () => {
		const mockControl = {} as never;
		render(<DependentFormFields control={mockControl} />);
		expect(screen.getByText(/selecione/i)).toBeInTheDocument();
	});

	it("accepts control prop", () => {
		const mockControl = { test: "control" } as never;
		const { container } = render(<DependentFormFields control={mockControl} />);
		expect(container.firstChild).toBeTruthy();
	});
});
