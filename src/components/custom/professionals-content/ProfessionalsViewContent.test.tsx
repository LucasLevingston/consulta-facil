import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProfessionalsViewContent } from "./ProfessionalsViewContent";

vi.mock("@/components/custom/map/ProfessionalsMap", () => ({
	ProfessionalsMap: () => <div data-testid="professionals-map" />,
}));
vi.mock("@/components/custom/professional/professionals-list", () => ({
	default: () => <div data-testid="professionals-list" />,
}));
vi.mock("@/components/custom/custom-pagination", () => ({
	CustomPagination: ({ currentPage, totalPages }: any) => (
		<div data-testid="pagination">
			{currentPage}/{totalPages}
		</div>
	),
}));

const baseProps = {
	displayed: [],
	professionalsWithLocation: [],
	isNearbyMode: false,
	currentPage: 1,
	totalPages: 3,
	userLocation: null,
	onPageChange: vi.fn(),
};

describe("ProfessionalsViewContent", () => {
	it("renders map when viewMode is map", () => {
		render(<ProfessionalsViewContent {...baseProps} viewMode="map" />);
		expect(screen.getByTestId("professionals-map")).toBeInTheDocument();
	});

	it("renders empty message in map mode when no professionals with location", () => {
		render(<ProfessionalsViewContent {...baseProps} viewMode="map" />);
		expect(
			screen.getByText(/Nenhum profissional com localização/),
		).toBeInTheDocument();
	});

	it("renders list when viewMode is list", () => {
		render(<ProfessionalsViewContent {...baseProps} viewMode="list" />);
		expect(screen.getByTestId("professionals-list")).toBeInTheDocument();
	});

	it("renders pagination in list mode when not nearby", () => {
		render(<ProfessionalsViewContent {...baseProps} viewMode="list" />);
		expect(screen.getByTestId("pagination")).toBeInTheDocument();
	});

	it("hides pagination when isNearbyMode", () => {
		render(
			<ProfessionalsViewContent
				{...baseProps}
				viewMode="list"
				isNearbyMode={true}
			/>,
		);
		expect(screen.queryByTestId("pagination")).not.toBeInTheDocument();
	});
});
