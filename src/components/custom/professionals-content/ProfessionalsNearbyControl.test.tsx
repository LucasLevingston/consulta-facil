import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Loader2: () => <div>loader</div>,
	Navigation: () => <div>navigation</div>,
	X: () => <div>close</div>,
}));

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => <div {...props}>{children}</div>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		disabled,
		children,
		...props
	}: {
		onClick?: () => void;
		disabled?: boolean;
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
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
		<div data-testid="select" data-value={value} data-on-change={onValueChange}>
			{children}
		</div>
	),
	SelectTrigger: ({
		children,
		...props
	}: {
		children: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" {...props} data-testid="select-trigger">
			{children}
		</button>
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
	}) => <div data-testid={`select-item-${value}`}>{children}</div>,
	SelectValue: () => <div>SelectValue</div>,
}));

import { ProfessionalsNearbyControl } from "./ProfessionalsNearbyControl";

describe("ProfessionalsNearbyControl", () => {
	const mockRadiusOptions = [
		{ value: "5", label: "5 km" },
		{ value: "10", label: "10 km" },
		{ value: "20", label: "20 km" },
	];

	it("renders button when nearby mode is off", () => {
		const onRequestLocation = vi.fn();
		render(
			<ProfessionalsNearbyControl
				isNearbyMode={false}
				radiusKm={5}
				locationLoading={false}
				radiusOptions={mockRadiusOptions}
				onSetRadiusKm={vi.fn()}
				onClearLocation={vi.fn()}
				onRequestLocation={onRequestLocation}
			/>,
		);
		expect(screen.getByText("Perto de mim")).toBeInTheDocument();
	});

	it("disables button when location is loading", () => {
		render(
			<ProfessionalsNearbyControl
				isNearbyMode={false}
				radiusKm={5}
				locationLoading={true}
				radiusOptions={mockRadiusOptions}
				onSetRadiusKm={vi.fn()}
				onClearLocation={vi.fn()}
				onRequestLocation={vi.fn()}
			/>,
		);
		const button = screen.getByRole("button", { name: /perto de mim/i });
		expect(button).toBeDisabled();
	});

	it("calls onRequestLocation when button clicked", async () => {
		const onRequestLocation = vi.fn();
		render(
			<ProfessionalsNearbyControl
				isNearbyMode={false}
				radiusKm={5}
				locationLoading={false}
				radiusOptions={mockRadiusOptions}
				onSetRadiusKm={vi.fn()}
				onClearLocation={vi.fn()}
				onRequestLocation={onRequestLocation}
			/>,
		);
		const button = screen.getByRole("button", { name: /perto de mim/i });
		await userEvent.click(button);
		expect(onRequestLocation).toHaveBeenCalled();
	});

	it("renders select and badge when nearby mode is on", () => {
		render(
			<ProfessionalsNearbyControl
				isNearbyMode={true}
				radiusKm={10}
				locationLoading={false}
				radiusOptions={mockRadiusOptions}
				onSetRadiusKm={vi.fn()}
				onClearLocation={vi.fn()}
				onRequestLocation={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
		expect(screen.getByText("Perto de você")).toBeInTheDocument();
	});

	it("renders all radius options in select", () => {
		render(
			<ProfessionalsNearbyControl
				isNearbyMode={true}
				radiusKm={5}
				locationLoading={false}
				radiusOptions={mockRadiusOptions}
				onSetRadiusKm={vi.fn()}
				onClearLocation={vi.fn()}
				onRequestLocation={vi.fn()}
			/>,
		);
		expect(screen.getByTestId("select-item-5")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-10")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-20")).toBeInTheDocument();
	});

	it("calls onClearLocation when close button clicked", async () => {
		const onClearLocation = vi.fn();
		render(
			<ProfessionalsNearbyControl
				isNearbyMode={true}
				radiusKm={5}
				locationLoading={false}
				radiusOptions={mockRadiusOptions}
				onSetRadiusKm={vi.fn()}
				onClearLocation={onClearLocation}
				onRequestLocation={vi.fn()}
			/>,
		);
		const closeButton = screen.getAllByRole("button")[1];
		await userEvent.click(closeButton);
		expect(onClearLocation).toHaveBeenCalled();
	});
});
