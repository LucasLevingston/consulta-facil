import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useSearchParams: vi.fn(() => ({
		get: vi.fn((param: string) => {
			if (param === "examId") return null;
			return null;
		}),
	})),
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
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			<span data-testid="count">
				{count} {countLabel}
			</span>
		</div>
	),
}));

vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="suspense-boundary">{children}</div>
	),
}));

vi.mock("@/components/laboratories/lab-card", () => ({
	LabCard: ({
		lab,
		examRequestId,
	}: {
		lab: { id: string; name: string };
		examRequestId: string | null;
	}) => (
		<div data-testid={`lab-card-${lab.id}`}>
			{lab.name}
			{examRequestId && " - with exam"}
		</div>
	),
}));

vi.mock("@/components/laboratories/lab-filters", () => ({
	LabFilters: () => <div data-testid="lab-filters">Filters</div>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		variant,
		size,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		variant?: string;
		size?: string;
	}) => (
		<button
			type="button"
			onClick={onClick}
			data-variant={variant}
			data-size={size}
		>
			{children}
		</button>
	),
}));

vi.mock("./use-lab-filters", () => ({
	useLabFilters: vi.fn(() => ({
		derived: { totalActive: 2 },
		actions: { clearFilters: vi.fn() },
		displayed: [
			{ id: "lab-1", name: "Laboratório A" },
			{ id: "lab-2", name: "Laboratório B" },
		],
	})),
}));

import { LaboratoriesPageView } from "./laboratories-page-view";

describe("LaboratoriesPageView", () => {
	beforeEach(() => localStorage.setItem("authToken", "token"));

	it("asks visitors to sign in", () => {
		localStorage.removeItem("authToken");
		render(<LaboratoriesPageView />);

		expect(screen.getByRole("link", { name: "Entrar" })).toBeInTheDocument();
		expect(screen.queryByTestId("lab-filters")).not.toBeInTheDocument();
	});

	it("renders page header with correct title", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByText("Laboratórios de Exames")).toBeInTheDocument();
	});

	it("renders page header with correct description when no examId", () => {
		render(<LaboratoriesPageView />);

		expect(
			screen.getByText("Encontre laboratórios para realizar seus exames."),
		).toBeInTheDocument();
	});

	it("displays lab count in header", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByTestId("count")).toHaveTextContent("2 laboratório");
	});

	it("renders lab filters component", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByTestId("lab-filters")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders all displayed labs", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByText("Laboratório A")).toBeInTheDocument();
		expect(screen.getByText("Laboratório B")).toBeInTheDocument();
	});

	it("renders lab cards with correct data-testid", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByTestId("lab-card-lab-1")).toBeInTheDocument();
		expect(screen.getByTestId("lab-card-lab-2")).toBeInTheDocument();
	});

	it("renders page header component", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("renders grid layout for lab cards", () => {
		const { container } = render(<LaboratoriesPageView />);

		const grid = container.querySelector(".grid.gap-4");
		expect(grid).toBeInTheDocument();
	});

	it("renders filters and page header structure correctly", () => {
		render(<LaboratoriesPageView />);

		expect(screen.getByTestId("lab-filters")).toBeInTheDocument();
		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});
});
