import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Label } from "./label";

vi.mock("radix-ui", () => ({
	Label: {
		Root: ({ children, className, ...props }: Record<string, unknown>) => (
			<label className={className} {...props}>
				{children}
			</label>
		),
	},
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes.filter(Boolean).join(" ");
	},
}));

describe("Label", () => {
	it("renders a label element", () => {
		const { container } = render(<Label>Label Text</Label>);
		const label = container.querySelector("[data-slot='label']");
		expect(label).toBeInTheDocument();
		expect(label?.tagName).toBe("LABEL");
	});

	it("displays label text content", () => {
		render(<Label>My Label</Label>);
		expect(screen.getByText("My Label")).toBeInTheDocument();
	});

	it("applies default label classes", () => {
		const { container } = render(<Label>Label</Label>);
		const label = container.querySelector("[data-slot='label']");
		expect(label).toHaveClass("flex", "items-center", "gap-2");
	});

	it("accepts and applies custom className", () => {
		const { container } = render(
			<Label className="text-lg font-bold">Label</Label>,
		);
		const label = container.querySelector("[data-slot='label']");
		expect(label).toHaveClass("text-lg", "font-bold", "flex");
	});

	it("passes through htmlFor prop for accessibility", () => {
		const { container } = render(<Label htmlFor="input-id">Label</Label>);
		const label = container.querySelector("[data-slot='label']");
		expect(label).toHaveAttribute("for", "input-id");
	});

	it("renders with children elements", () => {
		const { container } = render(
			<Label>
				<span>Icon</span>
				Text
			</Label>,
		);
		const label = container.querySelector("[data-slot='label']");
		expect(label).toBeInTheDocument();
		expect(label?.textContent).toContain("Icon");
		expect(label?.textContent).toContain("Text");
	});
});
