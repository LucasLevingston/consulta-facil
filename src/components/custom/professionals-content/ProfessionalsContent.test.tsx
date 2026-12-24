import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
	useSearchParams: vi.fn(() => ({
		get: vi.fn().mockReturnValue(null),
	})),
}));

vi.mock("@/components/custom/page-header", () => ({
	default: ({
		title,
		description,
		count,
		countLabel,
		countLabelPlural,
	}: never) => (
		<div data-testid="page-header">
			<h1>{title}</h1>
			<p>{description}</p>
			{count !== undefined && (
				<span>
					{count} {count === 1 ? countLabel : countLabelPlural}
				</span>
			)}
		</div>
	),
}));

vi.mock("./ProfessionalsToolbar", () => ({
	ProfessionalsToolbar: () => (
		<div data-testid="professionals-toolbar">Toolbar</div>
	),
}));

vi.mock("./ProfessionalsViewContent", () => ({
	ProfessionalsViewContent: () => (
		<div data-testid="professionals-view">View</div>
	),
}));

vi.mock("./use-professionals-filters", () => ({
	useProfessionalsFilters: vi.fn(() => ({
		viewMode: "grid" as const,
		location: { radiusKm: 5, locationLoading: false, userLocation: null },
		actions: {
			setRadiusKm: vi.fn(),
			clearLocation: vi.fn(),
			requestLocation: vi.fn(),
			setViewMode: vi.fn(),
			goToPage: vi.fn(),
		},
		displayed: [],
		professionalsWithLocation: [],
		totalElements: 0,
		totalPages: 0,
		currentPage: 0,
		isNearbyMode: false,
		isLoading: false,
		radiusOptions: [],
	})),
}));

import ProfessionalsContent from "./ProfessionalsContent";
import { useProfessionalsFilters } from "./use-professionals-filters";

describe("ProfessionalsContent", () => {
	it("renders page header with title", () => {
		render(<ProfessionalsContent />);
		expect(screen.getByText("Profissionais")).toBeInTheDocument();
	});

	it("renders page description", () => {
		render(<ProfessionalsContent />);
		expect(
			screen.getByText("Encontre especialistas cadastrados na plataforma."),
		).toBeInTheDocument();
	});

	it("renders professionals toolbar", () => {
		render(<ProfessionalsContent />);
		expect(screen.getByTestId("professionals-toolbar")).toBeInTheDocument();
	});

	it("renders professionals view content", () => {
		render(<ProfessionalsContent />);
		expect(screen.getByTestId("professionals-view")).toBeInTheDocument();
	});

	it("displays total element count", () => {
		render(<ProfessionalsContent />);
		expect(screen.getByText("0 profissionais")).toBeInTheDocument();
	});

	it("renders singular profissional for count 1", () => {
		vi.mocked(useProfessionalsFilters).mockReturnValueOnce({
			viewMode: "grid" as const,
			location: { radiusKm: 5, locationLoading: false, userLocation: null },
			actions: {
				setRadiusKm: vi.fn(),
				clearLocation: vi.fn(),
				requestLocation: vi.fn(),
				setViewMode: vi.fn(),
				goToPage: vi.fn(),
			},
			displayed: [],
			professionalsWithLocation: [],
			totalElements: 1,
			totalPages: 1,
			currentPage: 0,
			isNearbyMode: false,
			isLoading: false,
			radiusOptions: [],
		} as never);

		render(<ProfessionalsContent />);
		expect(screen.getByText("1 profissional")).toBeInTheDocument();
	});

	it("renders view content when not loading nearby", () => {
		render(<ProfessionalsContent />);
		expect(screen.getByTestId("professionals-view")).toBeInTheDocument();
		expect(
			screen.queryByText(/Buscando profissionais/),
		).not.toBeInTheDocument();
	});

	it("does not show filter warning when days filter is empty", () => {
		render(<ProfessionalsContent />);
		expect(
			screen.queryByText(/Filtro por dia de atendimento exige/),
		).not.toBeInTheDocument();
	});
});
