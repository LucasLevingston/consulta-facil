import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfessionalsToolbar } from "./ProfessionalsToolbar";

vi.mock("lucide-react", () => ({
	LayoutList: () => <span data-testid="layout-icon">📋</span>,
	MapIcon: () => <span data-testid="map-icon">🗺</span>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		variant: _variant,
		size: _size,
		className: _className,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		variant?: string;
		size?: string;
		className?: string;
	}) => (
		<button type="button" onClick={onClick}>
			{children}
		</button>
	),
}));

vi.mock("@/components/custom/professional/professional-filters", () => ({
	default: () => <div data-testid="filters">Filters</div>,
}));

vi.mock("./ProfessionalsNearbyControl", () => ({
	ProfessionalsNearbyControl: () => (
		<div data-testid="nearby-control">Nearby Control</div>
	),
}));

describe("ProfessionalsToolbar", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	const mockOnSetViewMode = vi.fn();
	const mockOnSetRadiusKm = vi.fn();
	const mockOnClearLocation = vi.fn();
	const mockOnRequestLocation = vi.fn();

	const defaultProps = {
		viewMode: "list" as const,
		isNearbyMode: false,
		radiusKm: 5,
		locationLoading: false,
		radiusOptions: [
			{ value: "5", label: "5 km" },
			{ value: "10", label: "10 km" },
		],
		onSetRadiusKm: mockOnSetRadiusKm,
		onClearLocation: mockOnClearLocation,
		onRequestLocation: mockOnRequestLocation,
		onSetViewMode: mockOnSetViewMode,
	};

	it("renders filters component", () => {
		render(<ProfessionalsToolbar {...defaultProps} />);
		expect(screen.getByTestId("filters")).toBeInTheDocument();
	});

	it("renders nearby control component", () => {
		render(<ProfessionalsToolbar {...defaultProps} />);
		expect(screen.getByTestId("nearby-control")).toBeInTheDocument();
	});

	it("renders view mode toggle buttons", () => {
		render(<ProfessionalsToolbar {...defaultProps} />);
		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThanOrEqual(2);
	});

	it("calls onSetViewMode when list button is clicked", async () => {
		render(<ProfessionalsToolbar {...defaultProps} viewMode="map" />);
		const buttons = screen.getAllByRole("button");
		const listButton = buttons[buttons.length - 2];
		await userEvent.click(listButton);
		expect(mockOnSetViewMode).toHaveBeenCalledWith("list");
	});

	it("calls onSetViewMode when map button is clicked", async () => {
		render(<ProfessionalsToolbar {...defaultProps} viewMode="list" />);
		const buttons = screen.getAllByRole("button");
		const mapButton = buttons[buttons.length - 1];
		await userEvent.click(mapButton);
		expect(mockOnSetViewMode).toHaveBeenCalledWith("map");
	});
});
