import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("radix-ui", () => ({
	Separator: {
		Root: ({
			className,
			decorative,
			orientation,
			...props
		}: {
			className: string;
			decorative: boolean;
			orientation: string;
			children?: React.ReactNode;
		}) => (
			<div
				data-slot="separator"
				data-decorative={decorative}
				data-orientation={orientation}
				className={className}
				{...props}
			/>
		),
	},
}));

import { Separator } from "./separator";

describe("Separator", () => {
	it("renders with default horizontal orientation and decorative=true", () => {
		const { container } = render(<Separator />);
		const separator = container.querySelector('[data-slot="separator"]');
		expect(separator).toBeInTheDocument();
		expect(separator).toHaveAttribute("data-orientation", "horizontal");
		expect(separator).toHaveAttribute("data-decorative", "true");
	});

	it("applies default styling classes", () => {
		const { container } = render(<Separator />);
		const separator = container.querySelector('[data-slot="separator"]');
		expect(separator).toHaveClass("shrink-0");
		expect(separator).toHaveClass("bg-border");
	});

	it("applies horizontal orientation CSS styles", () => {
		const { container } = render(<Separator />);
		const separator = container.querySelector('[data-slot="separator"]');
		const className = separator?.getAttribute("class");
		expect(className).toContain("data-horizontal:h-px");
		expect(className).toContain("data-horizontal:w-full");
	});

	it("accepts custom orientation and decorative props", () => {
		const { container: vertContainer } = render(
			<Separator orientation="vertical" decorative={false} />,
		);
		const vertSeparator = vertContainer.querySelector(
			'[data-slot="separator"]',
		);
		expect(vertSeparator).toHaveAttribute("data-orientation", "vertical");
		expect(vertSeparator).toHaveAttribute("data-decorative", "false");
	});

	it("accepts and merges custom className with default styles", () => {
		const { container } = render(
			<Separator className="custom-color" data-testid="test-sep" />,
		);
		const separator = container.querySelector('[data-testid="test-sep"]');
		expect(separator).toHaveClass("shrink-0");
		expect(separator).toHaveClass("bg-border");
		expect(separator).toHaveClass("custom-color");
	});
});
