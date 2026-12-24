import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "./badge";

vi.mock("class-variance-authority", () => ({
	cva: (base: string, config: Record<string, unknown>) => {
		return (_props?: Record<string, unknown>) => base;
	},
}));

vi.mock("radix-ui", () => ({
	Slot: {
		Root: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => <span {...props}>{children}</span>,
	},
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes.filter(Boolean).join(" ");
	},
}));

describe("Badge", () => {
	it("renders a span element with default variant", () => {
		const { container } = render(<Badge>Default Badge</Badge>);
		const span = container.querySelector("[data-slot='badge']");
		expect(span).toBeInTheDocument();
		expect(span?.tagName).toBe("SPAN");
	});

	it("displays badge content", () => {
		render(<Badge>Badge Content</Badge>);
		expect(screen.getByText("Badge Content")).toBeInTheDocument();
	});

	it("applies data-variant attribute correctly", () => {
		const { container } = render(<Badge variant="secondary">Badge</Badge>);
		const badge = container.querySelector("[data-slot='badge']");
		expect(badge).toHaveAttribute("data-variant", "secondary");
	});

	it("applies different variant classes", () => {
		const { container } = render(
			<Badge variant="destructive">Destructive</Badge>,
		);
		const badge = container.querySelector("[data-slot='badge']");
		expect(badge).toHaveAttribute("data-variant", "destructive");
	});

	it("accepts custom className in addition to variant classes", () => {
		const { container } = render(
			<Badge variant="default" className="custom-class">
				Badge
			</Badge>,
		);
		const badge = container.querySelector("[data-slot='badge']");
		expect(badge).toHaveClass("custom-class");
	});
});
