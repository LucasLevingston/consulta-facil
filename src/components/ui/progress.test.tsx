import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("radix-ui", () => ({
	Progress: {
		Root: ({
			className,
			children,
			value,
			...props
		}: {
			className: string;
			children: React.ReactNode;
			value?: number;
		}) => (
			<div
				data-slot="progress"
				className={className}
				data-value={value}
				{...props}
			>
				{children}
			</div>
		),
		Indicator: ({
			className,
			style,
		}: {
			className: string;
			style?: React.CSSProperties;
		}) => (
			<div data-slot="progress-indicator" className={className} style={style} />
		),
	},
}));

import { Progress } from "./progress";

describe("Progress", () => {
	it("renders progress container and indicator with correct styling classes", () => {
		const { container } = render(<Progress value={50} />);
		const progressContainer = container.querySelector('[data-slot="progress"]');
		expect(progressContainer).toBeInTheDocument();
		expect(progressContainer).toHaveClass("relative");
		expect(progressContainer).toHaveClass("h-1.5");
		expect(progressContainer).toHaveClass("w-full");
		expect(progressContainer).toHaveClass("bg-muted");

		const indicator = container.querySelector(
			'[data-slot="progress-indicator"]',
		);
		expect(indicator).toBeInTheDocument();
		expect(indicator).toHaveClass("bg-primary");
	});

	it("calculates correct transform for different progress values", () => {
		const { container: container50 } = render(<Progress value={50} />);
		const indicator50 = container50.querySelector(
			'[data-slot="progress-indicator"]',
		);
		expect(indicator50?.getAttribute("style")).toContain("translateX(-50%)");

		const { container: container25 } = render(<Progress value={25} />);
		const indicator25 = container25.querySelector(
			'[data-slot="progress-indicator"]',
		);
		expect(indicator25?.getAttribute("style")).toContain("translateX(-75%)");
	});

	it("handles undefined value as 0% progress", () => {
		const { container } = render(<Progress />);
		const indicator = container.querySelector(
			'[data-slot="progress-indicator"]',
		);
		const style = indicator?.getAttribute("style");
		expect(style).toContain("translateX(-100%)");
	});

	it("accepts and applies custom className with defaults", () => {
		const { container } = render(
			<Progress value={60} className="custom-progress" />,
		);
		const progressContainer = container.querySelector('[data-slot="progress"]');
		expect(progressContainer).toHaveClass("custom-progress");
		expect(progressContainer).toHaveClass("relative");
	});

	it("passes through additional HTML attributes", () => {
		const { container } = render(
			<Progress value={40} data-testid="custom-progress" />,
		);
		const progressContainer = container.querySelector(
			'[data-testid="custom-progress"]',
		);
		expect(progressContainer).toBeInTheDocument();
		expect(progressContainer).toHaveAttribute("data-testid", "custom-progress");
	});
});
