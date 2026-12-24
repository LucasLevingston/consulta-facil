import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		children,
		variant,
	}: {
		children: React.ReactNode;
		variant?: unknown;
	}) => (
		<span data-testid="badge" data-variant={variant}>
			{children}
		</span>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="card" className={className}>
			{children}
		</div>
	),
	CardContent: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="card-content" className={className}>
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		type,
		value,
		disabled,
		onChange,
		className,
	}: {
		type: string;
		value: string;
		disabled?: boolean;
		onChange?: (e: { target: { value: string } }) => void;
		className?: string;
	}) => (
		<input
			data-testid={`input-${type}`}
			type={type}
			value={value}
			disabled={disabled}
			onChange={onChange}
			className={className}
		/>
	),
}));

vi.mock("@/components/ui/label", () => ({
	Label: ({
		children,
		className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => (
		<div data-testid="label" className={className}>
			{children}
		</div>
	),
}));

vi.mock("@/components/ui/switch", () => ({
	Switch: ({
		checked,
		onCheckedChange,
	}: {
		checked: boolean;
		onCheckedChange?: (checked: boolean) => void;
	}) => (
		<input
			type="checkbox"
			data-testid="switch"
			checked={checked}
			onChange={(e) => onCheckedChange?.(e.target.checked)}
		/>
	),
}));

vi.mock("@/features/schedule", () => ({
	DAY_LABELS: {
		MONDAY: "Segunda",
		TUESDAY: "Terça",
		WEDNESDAY: "Quarta",
		THURSDAY: "Quinta",
		FRIDAY: "Sexta",
		SATURDAY: "Sábado",
		SUNDAY: "Domingo",
	},
}));

import type { ClinicWorkingHoursItem, DayOfWeek } from "@/features/schedule";
import { ClinicHoursRow } from "./ClinicHoursRow";

describe("ClinicHoursRow", () => {
	const baseRow: ClinicWorkingHoursItem = {
		dayOfWeek: "MONDAY" as DayOfWeek,
		isOpen: true,
		openTime: "08:00",
		closeTime: "18:00",
	};

	it("renders day label", () => {
		const mockOnUpdate = vi.fn();
		render(<ClinicHoursRow row={baseRow} onUpdate={mockOnUpdate} />);
		expect(screen.getByText("Segunda")).toBeInTheDocument();
	});

	it("displays 'Aberto' badge when isOpen is true", () => {
		const mockOnUpdate = vi.fn();
		render(<ClinicHoursRow row={baseRow} onUpdate={mockOnUpdate} />);
		expect(screen.getByText("Aberto")).toBeInTheDocument();
	});

	it("displays 'Fechado' badge when isOpen is false", () => {
		const mockOnUpdate = vi.fn();
		const closedRow: ClinicWorkingHoursItem = { ...baseRow, isOpen: false };
		render(<ClinicHoursRow row={closedRow} onUpdate={mockOnUpdate} />);
		expect(screen.getByText("Fechado")).toBeInTheDocument();
	});

	it("renders time inputs with correct values", () => {
		const mockOnUpdate = vi.fn();
		render(<ClinicHoursRow row={baseRow} onUpdate={mockOnUpdate} />);
		const timeInputs = screen.getAllByTestId("input-time");
		expect(timeInputs[0]).toHaveValue("08:00");
		expect(timeInputs[1]).toHaveValue("18:00");
	});

	it("disables time inputs when isOpen is false", () => {
		const mockOnUpdate = vi.fn();
		const closedRow: ClinicWorkingHoursItem = { ...baseRow, isOpen: false };
		render(<ClinicHoursRow row={closedRow} onUpdate={mockOnUpdate} />);
		const timeInputs = screen.getAllByTestId("input-time");
		expect(timeInputs[0]).toBeDisabled();
		expect(timeInputs[1]).toBeDisabled();
	});

	it("calls onUpdate when switch is toggled", async () => {
		const mockOnUpdate = vi.fn();
		render(<ClinicHoursRow row={baseRow} onUpdate={mockOnUpdate} />);
		const switchElement = screen.getByTestId("switch");
		await userEvent.click(switchElement);
		expect(mockOnUpdate).toHaveBeenCalledWith("MONDAY", { isOpen: false });
	});

	it("renders card container element", () => {
		const mockOnUpdate = vi.fn();
		render(<ClinicHoursRow row={baseRow} onUpdate={mockOnUpdate} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("applies opacity class when clinic is closed", () => {
		const mockOnUpdate = vi.fn();
		const closedRow: ClinicWorkingHoursItem = { ...baseRow, isOpen: false };
		render(<ClinicHoursRow row={closedRow} onUpdate={mockOnUpdate} />);
		const card = screen.getByTestId("card");
		expect(card).toHaveClass("opacity-60");
	});
});
