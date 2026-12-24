import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const mockUsePatientsPage = vi.hoisted(() => vi.fn());

vi.mock("./use-patients-page", () => ({
	usePatientsPage: mockUsePatientsPage,
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
	}: {
		title: string;
		description: string;
		count: number;
		countLabel: string;
	}) => (
		<div>
			<h1>{title}</h1>
			<p>{description}</p>
			<span>{`${count} ${countLabel}`}</span>
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
}));

vi.mock("@/components/patients/PatientsGrid", () => ({
	PatientsGrid: ({
		patients,
	}: {
		patients: Array<{ id: string; name: string }>;
	}) => (
		<div data-testid="patients-grid">
			{patients.map((p) => (
				<div key={p.id} data-testid={`patient-${p.id}`}>
					{p.name}
				</div>
			))}
		</div>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		value,
		onChange,
		placeholder,
	}: {
		value: string;
		onChange: (e: { target: { value: string } }) => void;
		placeholder: string;
	}) => (
		<input
			type="text"
			value={value}
			onChange={onChange}
			placeholder={placeholder}
			data-testid="search-input"
		/>
	),
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({
		value,
		onValueChange,
		children,
	}: {
		value: string;
		onValueChange: (v: string) => void;
		children: React.ReactNode;
	}) => (
		<div data-testid="select-wrapper">
			<button
				type="button"
				data-testid="sort-trigger"
				onClick={() => onValueChange("name")}
			>
				{value}
			</button>
			{children}
		</div>
	),
	SelectTrigger: ({ children }: { children: React.ReactNode }) => (
		<button type="button">{children}</button>
	),
	SelectValue: ({ placeholder }: { placeholder: string }) => (
		<span>{placeholder}</span>
	),
	SelectContent: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	SelectItem: ({
		value,
		children,
	}: {
		value: string;
		children: React.ReactNode;
	}) => <div data-testid={`select-item-${value}`}>{children}</div>,
}));

vi.mock("@/components/custom/custom-pagination", () => ({
	CustomPagination: ({
		currentPage,
		totalPages,
		onPageChange,
	}: {
		currentPage: number;
		totalPages: number;
		onPageChange: (page: number) => void;
	}) => (
		<div>
			<button
				type="button"
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage >= totalPages}
				data-testid="next-page"
			>
				Next
			</button>
			<span>{`Page ${currentPage} of ${totalPages}`}</span>
		</div>
	),
}));

import { PatientsView } from "./patients-view";

describe("PatientsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders page header with correct title", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(screen.getByText("Pacientes")).toBeInTheDocument();
	});

	it("renders professional user description", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(
			screen.getByText("Lista de pacientes com consultas agendadas com você."),
		).toBeInTheDocument();
	});

	it("renders admin user description", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: true,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(
			screen.getByText("Todos os pacientes do sistema."),
		).toBeInTheDocument();
	});

	it("displays patient count", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 42,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(screen.getByText("42 paciente")).toBeInTheDocument();
	});

	it("renders search input field", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		const searchInput = screen.getByTestId("search-input");
		expect(searchInput).toBeInTheDocument();
		expect(searchInput).toHaveAttribute("placeholder", "Buscar por nome...");
	});

	it("renders sort dropdown", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(screen.getByTestId("select-wrapper")).toBeInTheDocument();
	});

	it("displays patients in grid", () => {
		const updateParams = vi.fn();
		mockUsePatientsPage.mockReturnValue({
			patients: [
				{ id: "1", name: "João Silva" },
				{ id: "2", name: "Maria Santos" },
			],
			totalPages: 1,
			totalElements: 2,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams,
		});

		render(<PatientsView />);

		expect(screen.getByTestId("patient-1")).toBeInTheDocument();
		expect(screen.getByTestId("patient-2")).toBeInTheDocument();
		expect(screen.getByText("João Silva")).toBeInTheDocument();
		expect(screen.getByText("Maria Santos")).toBeInTheDocument();
	});

	it("renders pagination with current page and total pages", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 5,
			totalElements: 50,
			page: 2,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(screen.getByText("Page 2 of 5")).toBeInTheDocument();
	});

	it("calls updateParams when search value changes", async () => {
		const updateParams = vi.fn();
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "João",
			sort: "recent",
			isAdmin: false,
			updateParams,
		});

		render(<PatientsView />);

		const searchInput = screen.getByTestId("search-input") as HTMLInputElement;
		await userEvent.clear(searchInput);
		await userEvent.type(searchInput, "Maria");

		expect(updateParams).toHaveBeenCalled();
	});

	it("displays empty grid when no patients", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(screen.getByTestId("patients-grid")).toBeInTheDocument();
		expect(screen.queryByTestId(/^patient-/)).not.toBeInTheDocument();
	});

	it("renders with different sort values", () => {
		const updateParams = vi.fn();
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 0,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "name",
			isAdmin: false,
			updateParams,
		});

		render(<PatientsView />);

		expect(screen.getByTestId("select-wrapper")).toBeInTheDocument();
	});

	it("renders pagination next button", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [],
			totalPages: 3,
			totalElements: 0,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(screen.getByTestId("next-page")).toBeInTheDocument();
	});

	it("displays multiple patients with pagination", () => {
		mockUsePatientsPage.mockReturnValue({
			patients: [
				{ id: "1", name: "Alice" },
				{ id: "2", name: "Bob" },
				{ id: "3", name: "Charlie" },
			],
			totalPages: 2,
			totalElements: 6,
			page: 1,
			search: "",
			sort: "recent",
			isAdmin: false,
			updateParams: vi.fn(),
		});

		render(<PatientsView />);

		expect(screen.getByTestId("patient-1")).toBeInTheDocument();
		expect(screen.getByTestId("patient-2")).toBeInTheDocument();
		expect(screen.getByTestId("patient-3")).toBeInTheDocument();
		expect(screen.getByText("Page 1 of 2")).toBeInTheDocument();
	});
});
