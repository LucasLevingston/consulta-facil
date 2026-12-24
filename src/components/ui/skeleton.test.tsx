import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Skeleton } from "./skeleton";

describe("Skeleton", () => {
	it("renders a div element", () => {
		const { container } = render(<Skeleton />);
		const div = container.querySelector("div");
		expect(div).toBeInTheDocument();
	});

	it("applies default skeleton classes", () => {
		const { container } = render(<Skeleton />);
		const div = container.querySelector("[data-slot='skeleton']");
		expect(div).toHaveClass("animate-pulse", "rounded-md", "bg-muted");
	});

	it("accepts and applies custom className", () => {
		const { container } = render(<Skeleton className="h-12 w-12" />);
		const div = container.querySelector("[data-slot='skeleton']");
		expect(div).toHaveClass("h-12", "w-12", "animate-pulse", "bg-muted");
	});

	it("passes through additional props", () => {
		const { container } = render(<Skeleton data-testid="custom-skeleton" />);
		const div = container.querySelector("[data-testid='custom-skeleton']");
		expect(div).toBeInTheDocument();
	});

	it("renders with aria-hidden when specified", () => {
		const { container } = render(<Skeleton aria-hidden />);
		const div = container.querySelector("[data-slot='skeleton']");
		expect(div).toHaveAttribute("aria-hidden");
	});
});
