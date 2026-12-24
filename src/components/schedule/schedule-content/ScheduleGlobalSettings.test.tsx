import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		disabled,
		variant,
		size,
		type,
		...props
	}: Record<string, unknown>) => (
		<button
			onClick={onClick as () => void}
			disabled={Boolean(disabled)}
			data-variant={variant}
			data-size={size}
			type={String(type) as "button" | "submit"}
			{...props}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/card", () => ({
	Card: ({ children }: Record<string, unknown>) => (
		<div data-testid="card">{children}</div>
	),
	CardContent: ({
		children,
		className: _className,
	}: Record<string, unknown>) => (
		<div data-testid="card-content">{children}</div>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		id,
		type,
		min,
		max,
		value,
		onChange,
		className: _className,
		...props
	}: Record<string, unknown>) => (
		<input
			id={String(id)}
			type={String(type)}
			min={String(min)}
			max={String(max)}
			value={String(value)}
			onChange={onChange as (e: { target: { value: string } }) => void}
			{...props}
		/>
	),
}));

vi.mock("@/components/ui/label", () => ({
	Label: ({
		htmlFor,
		children,
		className: _className,
	}: Record<string, unknown>) => (
		<label htmlFor={String(htmlFor)}>{children}</label>
	),
}));

import { ScheduleGlobalSettings } from "./ScheduleGlobalSettings";

describe("ScheduleGlobalSettings", () => {
	const defaultProps = {
		defaultDuration: 30,
		defaultBreak: 5,
		onApply: vi.fn(),
	};

	it("renders card structure", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		expect(screen.getByTestId("card")).toBeInTheDocument();
	});

	it("displays title", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		expect(screen.getByText("Configurações de consulta")).toBeInTheDocument();
	});

	it("renders duration input field", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		const durationInput = screen.getByDisplayValue("30");
		expect(durationInput).toHaveAttribute("type", "number");
		expect(durationInput).toHaveAttribute("min", "5");
		expect(durationInput).toHaveAttribute("max", "480");
	});

	it("renders break time input field", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		const breakInput = screen.getByDisplayValue("5");
		expect(breakInput).toHaveAttribute("type", "number");
		expect(breakInput).toHaveAttribute("min", "0");
		expect(breakInput).toHaveAttribute("max", "120");
	});

	it("displays duration label", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		expect(screen.getByText("Duração da consulta (min)")).toBeInTheDocument();
	});

	it("displays break time label", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		expect(
			screen.getByText("Intervalo entre consultas (min)"),
		).toBeInTheDocument();
	});

	it("renders apply button", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		expect(
			screen.getByRole("button", { name: /Aplicar a todos os dias/ }),
		).toBeInTheDocument();
	});

	it("updates duration input value when user types", async () => {
		const user = userEvent.setup();
		render(<ScheduleGlobalSettings {...defaultProps} />);
		const durationInput = screen.getByDisplayValue("30");

		await user.clear(durationInput);
		await user.type(durationInput, "45");
		expect(durationInput).toHaveValue(45);
	});

	it("updates break time input value when user types", async () => {
		const user = userEvent.setup();
		render(<ScheduleGlobalSettings {...defaultProps} />);
		const breakInput = screen.getByDisplayValue("5");

		await user.clear(breakInput);
		await user.type(breakInput, "15");
		expect(breakInput).toHaveValue(15);
	});

	it("calls onApply with current values when apply button clicked", async () => {
		const onApplyMock = vi.fn();
		const user = userEvent.setup();
		render(
			<ScheduleGlobalSettings
				defaultDuration={30}
				defaultBreak={5}
				onApply={onApplyMock}
			/>,
		);

		const applyButton = screen.getByRole("button", {
			name: /Aplicar a todos os dias/,
		});
		await user.click(applyButton);

		expect(onApplyMock).toHaveBeenCalledWith(30, 5);
	});

	it("calls onApply with updated values when apply button clicked after change", async () => {
		const onApplyMock = vi.fn();
		const user = userEvent.setup();
		render(
			<ScheduleGlobalSettings
				defaultDuration={30}
				defaultBreak={5}
				onApply={onApplyMock}
			/>,
		);

		const durationInput = screen.getByDisplayValue("30");
		await user.clear(durationInput);
		await user.type(durationInput, "60");

		const applyButton = screen.getByRole("button", {
			name: /Aplicar a todos os dias/,
		});
		await user.click(applyButton);

		expect(onApplyMock).toHaveBeenCalledWith(60, 5);
	});

	it("resets to default values when props change", () => {
		const { rerender } = render(
			<ScheduleGlobalSettings
				defaultDuration={30}
				defaultBreak={5}
				onApply={vi.fn()}
			/>,
		);
		expect(screen.getByDisplayValue("30")).toBeInTheDocument();

		rerender(
			<ScheduleGlobalSettings
				defaultDuration={45}
				defaultBreak={10}
				onApply={vi.fn()}
			/>,
		);
		expect(screen.getByDisplayValue("45")).toBeInTheDocument();
		expect(screen.getByDisplayValue("10")).toBeInTheDocument();
	});

	it("applies outline variant to button", () => {
		render(<ScheduleGlobalSettings {...defaultProps} />);
		const button = screen.getByRole("button", {
			name: /Aplicar a todos os dias/,
		});
		expect(button).toHaveAttribute("data-variant", "outline");
	});
});
