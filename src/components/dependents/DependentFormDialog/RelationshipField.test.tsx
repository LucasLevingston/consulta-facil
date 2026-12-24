import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({ render }: { render: (p: unknown) => React.ReactNode }) =>
		render({
			field: { onChange: vi.fn(), value: "" },
			fieldState: { error: null },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => <span />,
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select">{children}</div>
	),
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
		<button type="button" data-testid={`select-item-${value}`} value={value}>
			{children}
		</button>
	),
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<button type="button" data-testid="select-trigger">
			{children}
		</button>
	),
	SelectValue: ({ placeholder }: { placeholder: string }) => (
		<span data-testid="select-value">{placeholder}</span>
	),
}));

vi.mock("@/utils/constants/relationship-labels", () => ({
	RELATIONSHIP_LABELS: {
		SPOUSE: "Cônjuge",
		CHILD: "Filho(a)",
		PARENT: "Pai/Mãe",
		SIBLING: "Irmão(ã)",
	},
}));

import { RelationshipField } from "./RelationshipField";

describe("RelationshipField", () => {
	it("renders form field", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);
		expect(screen.getByTestId("select")).toBeInTheDocument();
	});

	it("renders form label", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);
		expect(screen.getByText("Relação *")).toBeInTheDocument();
	});

	it("renders select trigger", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);
		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
	});

	it("displays placeholder text in select value", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);
		expect(screen.getByTestId("select-value")).toHaveTextContent("Selecione");
	});

	it("renders select content", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);
		expect(screen.getByTestId("select-content")).toBeInTheDocument();
	});

	it("renders all relationship options", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);

		expect(screen.getByText("Cônjuge")).toBeInTheDocument();
		expect(screen.getByText("Filho(a)")).toBeInTheDocument();
		expect(screen.getByText("Pai/Mãe")).toBeInTheDocument();
		expect(screen.getByText("Irmão(ã)")).toBeInTheDocument();
	});

	it("renders form message element for validation errors", () => {
		const mockControl = { _formValues: {} } as never;
		const { container } = render(<RelationshipField control={mockControl} />);
		expect(container.querySelector("span")).toBeInTheDocument();
	});

	it("renders four select item buttons for each relationship type", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);

		expect(screen.getByTestId("select-item-SPOUSE")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-CHILD")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-PARENT")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-SIBLING")).toBeInTheDocument();
	});

	it("renders select item with correct value attributes", () => {
		const mockControl = { _formValues: {} } as never;
		render(<RelationshipField control={mockControl} />);

		const spouseItem = screen.getByTestId("select-item-SPOUSE");
		expect(spouseItem).toHaveAttribute("value", "SPOUSE");
	});
});
