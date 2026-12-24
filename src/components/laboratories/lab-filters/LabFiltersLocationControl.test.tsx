import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/badge", () => ({
	Badge: ({ children, variant, className }: Record<string, unknown>) => (
		<div
			data-testid="badge"
			data-variant={variant}
			className={String(className)}
		>
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		variant,
		size,
		disabled,
		onClick,
		className,
	}: Record<string, unknown>) => (
		<button
			data-testid="button"
			data-variant={variant}
			data-size={size}
			disabled={Boolean(disabled)}
			onClick={onClick}
			className={String(className)}
			type="button"
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/select", () => ({
	Select: ({ children }: Record<string, unknown>) => (
		<div data-testid="select">{children}</div>
	),
	SelectTrigger: ({ children, className }: Record<string, unknown>) => (
		<div data-testid="select-trigger" className={String(className)}>
			{children}
		</div>
	),
	SelectValue: () => <div data-testid="select-value" />,
	SelectContent: ({ children, className }: Record<string, unknown>) => (
		<div data-testid="select-content" className={String(className)}>
			{children}
		</div>
	),
	SelectItem: ({ children, value }: Record<string, unknown>) => (
		<div data-testid="select-item" data-value={value}>
			{children}
		</div>
	),
}));

import type { UseLabFiltersReturn } from "@/app/laboratories/use-lab-filters";
import { LabFiltersLocationControl } from "./LabFiltersLocationControl";

describe("LabFiltersLocationControl", () => {
	const createMockHook = (overrides?: Partial<UseLabFiltersReturn>) =>
		({
			location: {
				radiusKm: 10,
				locationLoading: false,
			},
			options: {
				radiusOptions: [
					{ value: "5", label: "5 km" },
					{ value: "10", label: "10 km" },
					{ value: "20", label: "20 km" },
				],
			},
			derived: {
				isNearbyMode: false,
			},
			actions: {
				setRadiusKm: vi.fn(),
				clearLocation: vi.fn(),
				requestLocation: vi.fn(),
			},
			...overrides,
		}) as UseLabFiltersReturn;

	it("renders request location button when not in nearby mode", () => {
		const hook = createMockHook();
		render(<LabFiltersLocationControl hook={hook} />);

		const button = screen.getByRole("button", { name: /Perto de mim/i });
		expect(button).toBeInTheDocument();
	});

	it("disables button when location is loading", () => {
		const hook = createMockHook({
			location: { radiusKm: 10, locationLoading: true },
		});
		render(<LabFiltersLocationControl hook={hook} />);

		const button = screen.getByRole("button", { name: /Perto de mim/i });
		expect(button).toBeDisabled();
	});

	it("calls requestLocation when button is clicked", () => {
		const mockRequestLocation = vi.fn();
		const hook = createMockHook({
			actions: {
				setRadiusKm: vi.fn(),
				clearLocation: vi.fn(),
				requestLocation: mockRequestLocation,
			},
		});
		render(<LabFiltersLocationControl hook={hook} />);

		const button = screen.getByRole("button", { name: /Perto de mim/i });
		button.click();

		expect(mockRequestLocation).toHaveBeenCalled();
	});

	it("renders select and badge when in nearby mode", () => {
		const hook = createMockHook({
			derived: { isNearbyMode: true },
		});
		render(<LabFiltersLocationControl hook={hook} />);

		expect(screen.getByTestId("select")).toBeInTheDocument();
		expect(screen.getByTestId("badge")).toBeInTheDocument();
	});

	it("displays radius value in badge when in nearby mode", () => {
		const hook = createMockHook({
			location: { radiusKm: 20, locationLoading: false },
			derived: { isNearbyMode: true },
		});
		render(<LabFiltersLocationControl hook={hook} />);

		expect(screen.getByText(/20km/i)).toBeInTheDocument();
	});

	it("renders select items with radius options", () => {
		const hook = createMockHook({
			derived: { isNearbyMode: true },
		});
		render(<LabFiltersLocationControl hook={hook} />);

		const selectItems = screen.getAllByTestId("select-item");
		expect(selectItems.length).toBe(3);
	});

	it("calls clearLocation when clear button is clicked", () => {
		const mockClearLocation = vi.fn();
		const hook = createMockHook({
			derived: { isNearbyMode: true },
			actions: {
				setRadiusKm: vi.fn(),
				clearLocation: mockClearLocation,
				requestLocation: vi.fn(),
			},
		});
		render(<LabFiltersLocationControl hook={hook} />);

		const clearButton = screen.getByLabelText(/Remover localização/i);
		clearButton.click();

		expect(mockClearLocation).toHaveBeenCalled();
	});

	it("applies ml-auto class for right alignment", () => {
		const hook = createMockHook();
		const { container } = render(<LabFiltersLocationControl hook={hook} />);

		const wrapper = container.firstChild;
		expect(wrapper).toHaveClass("ml-auto");
	});

	it("renders flex items with gap when in nearby mode", () => {
		const hook = createMockHook({
			derived: { isNearbyMode: true },
		});
		const { container } = render(<LabFiltersLocationControl hook={hook} />);

		const innerDiv = container.querySelector(".flex.items-center.gap-2");
		expect(innerDiv).toBeInTheDocument();
	});
});
