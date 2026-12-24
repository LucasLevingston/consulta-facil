import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("radix-ui", () => ({
	AspectRatio: {
		Root: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div {...props} data-slot="aspect-ratio">
				{children}
			</div>
		),
	},
}));

import { AspectRatio } from "./aspect-ratio";

describe("AspectRatio", () => {
	it("renders a div element with aspect-ratio slot", () => {
		const { container } = render(<AspectRatio />);
		const element = container.querySelector("[data-slot='aspect-ratio']");
		expect(element).toBeInTheDocument();
	});

	it("renders with 16:9 ratio", () => {
		const { container } = render(<AspectRatio ratio={16 / 9} />);
		const element = container.querySelector("[data-slot='aspect-ratio']");
		expect(element).toHaveAttribute("ratio", String(16 / 9));
	});

	it("renders with 1:1 ratio", () => {
		const { container } = render(<AspectRatio ratio={1} />);
		const element = container.querySelector("[data-slot='aspect-ratio']");
		expect(element).toHaveAttribute("ratio", "1");
	});

	it("renders with children", () => {
		const { container } = render(
			<AspectRatio>
				{/* biome-ignore lint/performance/noImgElement: mock */}
				<img src="test.jpg" alt="test" />
			</AspectRatio>,
		);
		const img = container.querySelector("img");
		expect(img).toBeInTheDocument();
		expect(img).toHaveAttribute("src", "test.jpg");
	});

	it("accepts and applies custom className", () => {
		const { container } = render(<AspectRatio className="custom-class" />);
		const element = container.querySelector("[data-slot='aspect-ratio']");
		expect(element).toHaveClass("custom-class");
	});

	it("passes through additional props", () => {
		const { container } = render(<AspectRatio data-testid="custom-id" />);
		const element = container.querySelector("[data-testid='custom-id']");
		expect(element).toBeInTheDocument();
	});
});
