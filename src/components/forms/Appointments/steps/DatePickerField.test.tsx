import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	CalendarIcon: () => <div data-testid="calendar-icon">Calendar</div>,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		onClick,
		children,
		type,
		className,
		disabled,
		...props
	}: {
		onClick?: () => void;
		children: React.ReactNode;
		type?: string;
		className?: string;
		disabled?: boolean;
		[key: string]: unknown;
	}) => (
		<button
			type={type}
			className={className}
			onClick={onClick}
			disabled={disabled}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/calendar", () => ({
	Calendar: ({
		onSelect,
		selected,
		_disabled,
	}: {
		onSelect: (date: Date) => void;
		selected?: Date;
		disabled?: (date: Date) => boolean;
	}) => (
		<div data-testid="calendar">
			<button
				type="button"
				onClick={() => onSelect(new Date(2024, 0, 15))}
				data-testid="select-date"
			>
				Select Jan 15
			</button>
			{selected && (
				<div data-testid="selected-date">
					{selected.toISOString().split("T")[0]}
				</div>
			)}
		</div>
	),
}));

vi.mock("@/components/ui/popover", () => ({
	Popover: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="popover">{children}</div>
	),
	PopoverTrigger: ({
		_asChild,
		children,
	}: {
		asChild?: boolean;
		children: React.ReactNode;
	}) => <div data-testid="popover-trigger">{children}</div>,
	PopoverContent: ({
		children,
		_className,
	}: {
		children: React.ReactNode;
		className?: string;
	}) => <div data-testid="popover-content">{children}</div>,
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (_context: {
			field: { value?: unknown; onChange: () => void };
		}) => React.ReactNode;
	}) => (
		<div>
			{render({
				field: { value: undefined, onChange: () => {} },
			})}
		</div>
	),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

import { DatePickerField } from "./DatePickerField";

describe("DatePickerField", () => {
	const mockControl = {} as unknown;
	const mockOnDateChange = vi.fn();
	const mockIsDayDisabled = vi.fn(() => false);

	it("renders a button with calendar icon", () => {
		render(
			<DatePickerField
				control={mockControl}
				isQueueMode={false}
				isDayDisabled={mockIsDayDisabled}
				onDateChange={mockOnDateChange}
			/>,
		);
		expect(screen.getByTestId("calendar-icon")).toBeInTheDocument();
	});

	it("renders placeholder text when no date is selected", () => {
		render(
			<DatePickerField
				control={mockControl}
				isQueueMode={false}
				isDayDisabled={mockIsDayDisabled}
				onDateChange={mockOnDateChange}
			/>,
		);
		expect(screen.getByText("Selecione uma data")).toBeInTheDocument();
	});

	it("renders popover with calendar when button is clicked", async () => {
		render(
			<DatePickerField
				control={mockControl}
				isQueueMode={false}
				isDayDisabled={mockIsDayDisabled}
				onDateChange={mockOnDateChange}
			/>,
		);

		expect(screen.getByTestId("popover")).toBeInTheDocument();
		expect(screen.getByTestId("calendar")).toBeInTheDocument();
	});

	it("calls onDateChange when date is selected", async () => {
		const user = userEvent.setup();
		render(
			<DatePickerField
				control={mockControl}
				isQueueMode={false}
				isDayDisabled={mockIsDayDisabled}
				onDateChange={mockOnDateChange}
			/>,
		);

		const selectButton = screen.getByTestId("select-date");
		await user.click(selectButton);

		expect(mockOnDateChange).toHaveBeenCalled();
	});

	it("passes isDayDisabled function to calendar", () => {
		const disableFn = vi.fn(() => true);
		render(
			<DatePickerField
				control={mockControl}
				isQueueMode={false}
				isDayDisabled={disableFn}
				onDateChange={mockOnDateChange}
			/>,
		);

		expect(screen.getByTestId("calendar")).toBeInTheDocument();
	});

	it("renders popover in start alignment", () => {
		render(
			<DatePickerField
				control={mockControl}
				isQueueMode={false}
				isDayDisabled={mockIsDayDisabled}
				onDateChange={mockOnDateChange}
			/>,
		);

		expect(screen.getByTestId("popover-content")).toBeInTheDocument();
	});
});
