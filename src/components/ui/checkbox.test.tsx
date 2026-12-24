import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@remixicon/react", () => ({
	RiCheckLine: () => <svg data-testid="check-icon" />,
}));

vi.mock("radix-ui", () => ({
	Checkbox: {
		Root: ({
			className,
			children,
			...props
		}: {
			className: string;
			children?: React.ReactNode;
		}) => (
			<button
				type="button"
				data-slot="checkbox"
				className={className}
				{...props}
			>
				{children}
			</button>
		),
		Indicator: ({
			className,
			children,
		}: {
			className: string;
			children?: React.ReactNode;
		}) => (
			<div data-slot="checkbox-indicator" className={className}>
				{children}
			</div>
		),
	},
}));

import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
	it("renders checkbox button with indicator and check icon", () => {
		const { container } = render(<Checkbox />);
		const checkboxElement = container.querySelector('[data-slot="checkbox"]');
		expect(checkboxElement).toBeInTheDocument();
		expect(checkboxElement?.tagName).toBe("BUTTON");

		const indicator = container.querySelector(
			'[data-slot="checkbox-indicator"]',
		);
		expect(indicator).toBeInTheDocument();

		const checkIcon = document.querySelector('[data-testid="check-icon"]');
		expect(checkIcon).toBeInTheDocument();
	});

	it("applies default styling classes for checkbox and indicator", () => {
		const { container } = render(<Checkbox />);
		const checkboxElement = container.querySelector('[data-slot="checkbox"]');
		expect(checkboxElement).toHaveClass("relative");
		expect(checkboxElement).toHaveClass("flex");
		expect(checkboxElement).toHaveClass("rounded-[4px]");
		expect(checkboxElement).toHaveClass("border");
		expect(checkboxElement).toHaveClass("size-4");

		const indicator = container.querySelector(
			'[data-slot="checkbox-indicator"]',
		);
		expect(indicator).toHaveClass("grid");
		expect(indicator).toHaveClass("place-content-center");
	});

	it("accepts and merges custom className with defaults", () => {
		const { container } = render(<Checkbox className="custom-checkbox" />);
		const checkboxElement = container.querySelector('[data-slot="checkbox"]');
		expect(checkboxElement).toHaveClass("custom-checkbox");
		expect(checkboxElement).toHaveClass("relative");
	});

	it("applies focus and disabled state classes", () => {
		const { container: focusContainer } = render(<Checkbox />);
		const focusElement = focusContainer.querySelector('[data-slot="checkbox"]');
		expect(focusElement).toHaveClass("focus-visible:border-ring");
		expect(focusElement).toHaveClass("focus-visible:ring-3");

		const { container: disabledContainer } = render(<Checkbox disabled />);
		const disabledElement = disabledContainer.querySelector(
			'[data-slot="checkbox"]',
		);
		expect(disabledElement).toHaveClass("disabled:cursor-not-allowed");
		expect(disabledElement).toHaveClass("disabled:opacity-50");
	});

	it("passes through additional HTML attributes", () => {
		const { container } = render(<Checkbox data-testid="main-checkbox" />);
		const checkboxElement = container.querySelector(
			'[data-testid="main-checkbox"]',
		);
		expect(checkboxElement).toBeInTheDocument();
	});
});
