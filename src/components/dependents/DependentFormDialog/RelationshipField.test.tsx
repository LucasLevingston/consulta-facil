import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormField: ({ render: renderFn }: { render: (...args: never) => unknown }) =>
		renderFn({
			field: {
				onChange: vi.fn(),
				value: "SPOUSE",
			},
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<label htmlFor="relationship-field">{children}</label>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormMessage: () => <div data-testid="form-message" />,
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select">{children}</div>
	),
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<button type="button" data-testid="select-trigger">
			{children}
		</button>
	),
	SelectValue: ({ placeholder }: { placeholder?: string }) => (
		<span data-testid="select-value">{placeholder}</span>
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
		<button data-testid={`select-item-${value}`} type="button">
			{children}
		</button>
	),
}));

vi.mock("@/utils/constants/relationship-labels", () => ({
	RELATIONSHIP_LABELS: {
		SPOUSE: "Cônjuge",
		CHILD: "Filho",
		PARENT: "Pai/Mãe",
		SIBLING: "Irmão/Irmã",
	},
}));

import { RelationshipField } from "./RelationshipField";

describe("RelationshipField", () => {
	const mockControl = {
		register: vi.fn(),
		watch: vi.fn(),
	};

	it("renders form field", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByTestId("form-item")).toBeInTheDocument();
	});

	it("renders label text", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByText("Relação *")).toBeInTheDocument();
	});

	it("renders select trigger", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
	});

	it("renders placeholder text", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByText("Selecione")).toBeInTheDocument();
	});

	it("renders select content with options", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByTestId("select-content")).toBeInTheDocument();
	});

	it("renders form message element", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByTestId("form-message")).toBeInTheDocument();
	});

	it("renders all relationship options", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByTestId("select-item-SPOUSE")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-CHILD")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-PARENT")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-SIBLING")).toBeInTheDocument();
	});

	it("displays correct labels for each option", () => {
		render(<RelationshipField control={mockControl as never} />);

		expect(screen.getByText("Cônjuge")).toBeInTheDocument();
		expect(screen.getByText("Filho")).toBeInTheDocument();
		expect(screen.getByText("Pai/Mãe")).toBeInTheDocument();
		expect(screen.getByText("Irmão/Irmã")).toBeInTheDocument();
	});
});
