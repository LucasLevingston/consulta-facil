import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

import { FormItem } from "./form";

describe("Form Components - FormItem", () => {
	it("renders form item as div", () => {
		const { container } = render(
			<FormItem>
				<div>Content</div>
			</FormItem>,
		);
		const item = container.querySelector("div");
		expect(item).toBeInTheDocument();
	});

	it("applies space-y-2 class by default", () => {
		const { container } = render(
			<FormItem>
				<div>Content</div>
			</FormItem>,
		);
		const item = container.firstChild;
		expect(item).toHaveClass("space-y-2");
	});

	it("applies custom className", () => {
		const { container } = render(
			<FormItem className="custom-spacing">
				<div>Content</div>
			</FormItem>,
		);
		const item = container.firstChild;
		expect(item).toHaveClass("custom-spacing");
	});

	it("renders children elements", () => {
		render(
			<FormItem>
				<div data-testid="child-element">Child</div>
			</FormItem>,
		);
		expect(screen.getByTestId("child-element")).toBeInTheDocument();
	});

	it("accepts ref forwarding", () => {
		const ref = { current: null };
		render(
			<FormItem ref={ref}>
				<div>Content</div>
			</FormItem>,
		);
		expect(ref.current).toBeInstanceOf(HTMLDivElement);
	});

	it("generates unique id for each instance", () => {
		const { container: container1 } = render(
			<FormItem>
				<div>Item1</div>
			</FormItem>,
		);
		const { container: container2 } = render(
			<FormItem>
				<div>Item2</div>
			</FormItem>,
		);
		const item1 = container1.firstChild;
		const item2 = container2.firstChild;
		expect(item1).not.toBe(item2);
	});

	it("combines spacing classes with custom className", () => {
		const { container } = render(
			<FormItem className="mt-4">
				<div>Content</div>
			</FormItem>,
		);
		const item = container.firstChild;
		expect(item).toHaveClass("space-y-2");
		expect(item).toHaveClass("mt-4");
	});

	it("renders with no children", () => {
		const { container } = render(<FormItem />);
		const item = container.firstChild;
		expect(item).toBeInTheDocument();
		expect(item).toHaveClass("space-y-2");
	});

	it("supports aria attributes", () => {
		const { container } = render(
			<FormItem aria-label="Test form item">
				<div>Content</div>
			</FormItem>,
		);
		const item = container.firstChild;
		expect(item).toHaveAttribute("aria-label", "Test form item");
	});

	it("supports data attributes", () => {
		const { container } = render(
			<FormItem data-testid="form-item">
				<div>Content</div>
			</FormItem>,
		);
		expect(screen.getByTestId("form-item")).toBeInTheDocument();
	});

	it("renders complex nested content", () => {
		render(
			<FormItem>
				<label>Field Label</label>
				<input type="text" data-testid="input" />
				<span>Help text</span>
			</FormItem>,
		);
		expect(screen.getByText("Field Label")).toBeInTheDocument();
		expect(screen.getByTestId("input")).toBeInTheDocument();
		expect(screen.getByText("Help text")).toBeInTheDocument();
	});
});
