import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/clinics/ClinicsFilters", () => ({
	ClinicsFilters: ({
		hook,
	}: {
		hook: { filterState: { viewMode: string } };
	}) => (
		<div data-testid="clinics-filters">
			View Mode: {hook.filterState.viewMode}
		</div>
	),
}));

vi.mock("@/components/custom/clinic/ClinicCard", () => ({
	default: ({ clinic }: { clinic: { id: string; name: string } }) => (
		<div data-testid={`clinic-card-${clinic.id}`}>{clinic.name}</div>
	),
}));

vi.mock("@/components/custom/map/ClinicsMap", () => ({
	ClinicsMap: () => <div data-testid="clinics-map">Map</div>,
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

vi.mock("./use-clinics-filters", () => ({
	useClinicsFilters: vi.fn(() => ({
		filterState: { viewMode: "grid" },
		location: { userLocation: null },
		derived: { totalActive: 2 },
		actions: { clearFilters: vi.fn() },
		displayed: [
			{ id: "clinic-1", name: "Clínica A", latitude: null },
			{ id: "clinic-2", name: "Clínica B", latitude: -23.5 },
		],
	})),
}));

import { ClinicsPageView } from "./clinics-page-view";

describe("ClinicsPageView", () => {
	it("renders page header with correct title", () => {
		render(<ClinicsPageView />);

		expect(screen.getByText("Clínicas")).toBeInTheDocument();
	});

	it("renders page header with correct description", () => {
		render(<ClinicsPageView />);

		expect(
			screen.getByText(
				"Encontre clínicas e centros de saúde cadastrados na plataforma.",
			),
		).toBeInTheDocument();
	});

	it("displays clinic count in header", () => {
		render(<ClinicsPageView />);

		expect(screen.getByTestId("count")).toHaveTextContent("2 clínica");
	});

	it("renders clinics filters component", () => {
		render(<ClinicsPageView />);

		expect(screen.getByTestId("clinics-filters")).toBeInTheDocument();
	});

	it("renders suspense boundary", () => {
		render(<ClinicsPageView />);

		expect(screen.getByTestId("suspense-boundary")).toBeInTheDocument();
	});

	it("renders grid view by default", () => {
		render(<ClinicsPageView />);

		expect(screen.getByTestId("clinic-card-clinic-1")).toBeInTheDocument();
		expect(screen.getByTestId("clinic-card-clinic-2")).toBeInTheDocument();
	});

	it("displays all clinics in grid mode", () => {
		render(<ClinicsPageView />);

		expect(screen.getByText("Clínica A")).toBeInTheDocument();
		expect(screen.getByText("Clínica B")).toBeInTheDocument();
	});

	it("renders filters and page header with correct structure", () => {
		render(<ClinicsPageView />);

		expect(screen.getByTestId("clinics-filters")).toBeInTheDocument();
		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});

	it("renders cards in a grid layout", () => {
		const { container } = render(<ClinicsPageView />);

		const cards = container.querySelectorAll('[data-testid^="clinic-card-"]');
		expect(cards.length).toBeGreaterThan(0);
	});

	it("contains page header component", () => {
		render(<ClinicsPageView />);

		expect(screen.getByTestId("page-header")).toBeInTheDocument();
	});
});
