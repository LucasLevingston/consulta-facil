import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Search: () => <div data-testid="search-icon" />,
	X: () => <div data-testid="x-icon" />,
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		value,
		onChange,
		...props
	}: {
		placeholder?: string;
		value?: string;
		onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
	}) => (
		<input
			placeholder={placeholder}
			value={value}
			onChange={onChange}
			data-testid="filter-input"
			{...props}
		/>
	),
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
		<span>{placeholder}</span>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="select-content">{children}</div>
	),
	SelectItem: ({
		children,
		value,
		onClick,
	}: {
		children: React.ReactNode;
		value: string;
		onClick?: () => void;
	}) => (
		<div
			role="option"
			tabIndex={0}
			data-testid={`select-item-${value}`}
			onClick={onClick}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					onClick?.();
				}
			}}
			data-value={value}
		>
			{children}
		</div>
	),
}));

import { CustomFilterControls } from "./CustomFilterControls";
import type { FilterSearchConfig } from "./FilterSearchConfig.types";
import type { FilterSelectConfig } from "./FilterSelectConfig.types";

describe("CustomFilterControls", () => {
	it("renders search input with default placeholder", () => {
		const search: FilterSearchConfig = {
			value: "",
			onChange: vi.fn(),
		};

		render(<CustomFilterControls search={search} />);
		expect(screen.getByPlaceholderText("Buscar...")).toBeInTheDocument();
	});

	it("renders search input with custom placeholder", () => {
		const search: FilterSearchConfig = {
			value: "",
			onChange: vi.fn(),
			placeholder: "Buscar clínica...",
		};

		render(<CustomFilterControls search={search} />);
		expect(
			screen.getByPlaceholderText("Buscar clínica..."),
		).toBeInTheDocument();
	});

	it("displays clear button when search has value", () => {
		const search: FilterSearchConfig = {
			value: "test search",
			onChange: vi.fn(),
		};

		render(<CustomFilterControls search={search} />);
		expect(screen.getByTestId("x-icon")).toBeInTheDocument();
	});

	it("hides clear button when search is empty", () => {
		const search: FilterSearchConfig = {
			value: "",
			onChange: vi.fn(),
		};

		render(<CustomFilterControls search={search} />);
		expect(screen.queryByTestId("x-icon")).not.toBeInTheDocument();
	});

	it("calls onChange when typing in search input", async () => {
		const user = userEvent.setup();
		const onChange = vi.fn();
		const search: FilterSearchConfig = {
			value: "",
			onChange,
		};

		render(<CustomFilterControls search={search} />);
		const input = screen.getByTestId("filter-input");
		await user.type(input, "test");

		expect(onChange).toHaveBeenCalled();
	});

	it("renders select filters when provided", () => {
		const selects: FilterSelectConfig[] = [
			{
				id: "status",
				label: "Status",
				placeholder: "Selecione status",
				value: "",
				onChange: vi.fn(),
				options: [
					{ value: "active", label: "Ativo" },
					{ value: "inactive", label: "Inativo" },
				],
			},
		];

		render(<CustomFilterControls selects={selects} />);
		expect(screen.getAllByText("Selecione status")[0]).toBeInTheDocument();
	});

	it("renders multiple select filters", () => {
		const selects: FilterSelectConfig[] = [
			{
				id: "status",
				label: "Status",
				value: "",
				onChange: vi.fn(),
				options: [
					{ value: "active", label: "Ativo" },
					{ value: "inactive", label: "Inativo" },
				],
			},
			{
				id: "type",
				label: "Tipo",
				value: "",
				onChange: vi.fn(),
				options: [
					{ value: "clinic", label: "Clínica" },
					{ value: "individual", label: "Individual" },
				],
			},
		];

		render(<CustomFilterControls selects={selects} />);
		expect(screen.getAllByTestId("select")).toHaveLength(2);
	});

	it("renders select with _all option as default", () => {
		const selects: FilterSelectConfig[] = [
			{
				id: "category",
				label: "Categoria",
				placeholder: "Todas as categorias",
				value: "",
				onChange: vi.fn(),
				options: [
					{ value: "cat1", label: "Categoria 1" },
					{ value: "cat2", label: "Categoria 2" },
				],
			},
		];

		render(<CustomFilterControls selects={selects} />);
		expect(screen.getByTestId("select-item-_all")).toBeInTheDocument();
	});

	it("renders both search and select filters together", () => {
		const search: FilterSearchConfig = {
			value: "",
			onChange: vi.fn(),
		};
		const selects: FilterSelectConfig[] = [
			{
				id: "status",
				label: "Status",
				value: "",
				onChange: vi.fn(),
				options: [{ value: "active", label: "Ativo" }],
			},
		];

		render(<CustomFilterControls search={search} selects={selects} />);
		expect(screen.getByTestId("filter-input")).toBeInTheDocument();
		expect(screen.getByTestId("select")).toBeInTheDocument();
	});

	it("renders search icon", () => {
		const search: FilterSearchConfig = {
			value: "",
			onChange: vi.fn(),
		};

		render(<CustomFilterControls search={search} />);
		expect(screen.getByTestId("search-icon")).toBeInTheDocument();
	});
});
