import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("radix-ui", () => ({
	RadioGroup: {
		Root: ({
			children,
			className,
			...props
		}: {
			children: React.ReactNode;
			className?: string;
			[key: string]: unknown;
		}) => (
			<div data-testid="radio-group-root" className={className} {...props}>
				{children}
			</div>
		),
		Item: ({
			children,
			className,
			...props
		}: {
			children: React.ReactNode;
			className?: string;
			[key: string]: unknown;
		}) => (
			<div data-testid="radio-group-item" className={className} {...props}>
				{children}
			</div>
		),
		Indicator: ({
			children,
			className,
			...props
		}: {
			children?: React.ReactNode;
			className?: string;
			[key: string]: unknown;
		}) => (
			<span
				data-testid="radio-group-indicator"
				className={className}
				{...props}
			>
				{children}
			</span>
		),
	},
}));

import { RadioGroup, RadioGroupItem } from "./radio-group";

describe("RadioGroup", () => {
	it("renders with default classes", () => {
		const { container } = render(
			<RadioGroup>
				<div>Test</div>
			</RadioGroup>,
		);

		const root = screen.getByTestId("radio-group-root");
		expect(root).toBeInTheDocument();
		expect(root).toHaveClass("grid", "w-full", "gap-3");
	});

	it("applies custom className", () => {
		render(
			<RadioGroup className="custom-class">
				<div>Test</div>
			</RadioGroup>,
		);

		const root = screen.getByTestId("radio-group-root");
		expect(root).toHaveClass("custom-class");
	});

	it("passes props to root element", () => {
		render(
			<RadioGroup data-custom="value">
				<div>Test</div>
			</RadioGroup>,
		);

		const root = screen.getByTestId("radio-group-root");
		expect(root).toHaveAttribute("data-custom", "value");
	});

	it("renders children correctly", () => {
		render(
			<RadioGroup>
				<div>Child Content</div>
			</RadioGroup>,
		);

		expect(screen.getByText("Child Content")).toBeInTheDocument();
	});

	it("renders RadioGroupItem with default classes", () => {
		render(
			<RadioGroup>
				<RadioGroupItem value="option1" />
			</RadioGroup>,
		);

		const item = screen.getByTestId("radio-group-item");
		expect(item).toBeInTheDocument();
		expect(item).toHaveClass(
			"group/radio-group-item",
			"peer",
			"relative",
			"flex",
		);
	});

	it("renders RadioGroupItem with custom className", () => {
		render(
			<RadioGroup>
				<RadioGroupItem value="option1" className="custom-item" />
			</RadioGroup>,
		);

		const item = screen.getByTestId("radio-group-item");
		expect(item).toHaveClass("custom-item");
	});

	it("renders RadioGroupIndicator inside RadioGroupItem", () => {
		render(
			<RadioGroup>
				<RadioGroupItem value="option1" />
			</RadioGroup>,
		);

		const indicator = screen.getByTestId("radio-group-indicator");
		expect(indicator).toBeInTheDocument();
		expect(indicator).toHaveClass(
			"flex",
			"size-4",
			"items-center",
			"justify-center",
		);
	});
});
