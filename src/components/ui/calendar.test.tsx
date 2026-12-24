import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@remixicon/react", () => ({
	RiArrowDownSLine: ({
		className,
		...props
	}: {
		className?: string;
		[key: string]: unknown;
	}) => <div data-testid="arrow-down" className={className} {...props} />,
	RiArrowLeftSLine: ({
		className,
		...props
	}: {
		className?: string;
		[key: string]: unknown;
	}) => <div data-testid="arrow-left" className={className} {...props} />,
	RiArrowRightSLine: ({
		className,
		...props
	}: {
		className?: string;
		[key: string]: unknown;
	}) => <div data-testid="arrow-right" className={className} {...props} />,
}));

vi.mock("react-day-picker", () => ({
	DayPicker: ({
		className,
		...props
	}: {
		className?: string;
		[key: string]: unknown;
	}) => (
		<div
			data-testid="day-picker"
			data-slot="calendar"
			className={className}
			{...props}
		/>
	),
	getDefaultClassNames: () => ({
		root: "",
		months: "",
		month: "",
		nav: "",
		button_previous: "",
		button_next: "",
		month_caption: "",
		dropdowns: "",
		dropdown_root: "",
		dropdown: "",
		caption_label: "",
		month_grid: "",
		weekdays: "",
		weekday: "",
		week: "",
		week_number_header: "",
		week_number: "",
		day: "",
		range_start: "",
		range_middle: "",
		range_end: "",
		today: "",
		outside: "",
		disabled: "",
		hidden: "",
	}),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		...props
	}: {
		children?: React.ReactNode;
		[key: string]: unknown;
	}) => (
		<button type="button" {...props}>
			{children}
		</button>
	),
	buttonVariants: () => "",
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

import { Calendar } from "./calendar";

describe("Calendar", () => {
	it("renders a calendar component", () => {
		const { container } = render(<Calendar />);
		const calendar = container.querySelector("[data-slot='calendar']");
		expect(calendar).toBeInTheDocument();
	});

	it("renders with default props", () => {
		const { container } = render(<Calendar />);
		const dayPicker = container.querySelector("[data-testid='day-picker']");
		expect(dayPicker).toBeInTheDocument();
	});

	it("accepts custom className", () => {
		const { container } = render(<Calendar className="custom-calendar" />);
		const calendar = container.querySelector("[data-slot='calendar']");
		expect(calendar).toHaveClass("custom-calendar");
	});

	it("renders calendar with day picker", () => {
		render(<Calendar />);
		const dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
	});

	it("accepts showOutsideDays prop", () => {
		const { rerender } = render(<Calendar showOutsideDays={false} />);
		let dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
		rerender(<Calendar showOutsideDays={true} />);
		dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
	});

	it("accepts captionLayout prop", () => {
		const { rerender } = render(<Calendar captionLayout="label" />);
		let dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
		rerender(<Calendar captionLayout="buttons" />);
		dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
	});

	it("accepts buttonVariant prop", () => {
		const { rerender } = render(<Calendar buttonVariant="ghost" />);
		let dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
		rerender(<Calendar buttonVariant="outline" />);
		dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
	});

	it("accepts locale prop", () => {
		const locale = { code: "es" };
		render(<Calendar locale={locale} />);
		const dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
	});

	it("renders correctly with multiple props", () => {
		render(
			<Calendar
				captionLayout="buttons"
				buttonVariant="outline"
				showOutsideDays={false}
			/>,
		);
		const dayPicker = screen.getByTestId("day-picker");
		expect(dayPicker).toBeInTheDocument();
	});

	it("renders with data-slot calendar attribute", () => {
		const { container } = render(<Calendar />);
		const calendar = container.querySelector("[data-slot='calendar']");
		expect(calendar).toBeInTheDocument();
	});
});
