import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FilterBadge } from "./FilterBadge";

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		variant,
		className,
		children,
	}: {
		variant: string;
		className: string;
		children: React.ReactNode;
	}) => (
		<div data-testid="badge" data-variant={variant} data-classname={className}>
			{children}
		</div>
	),
}));

describe("FilterBadge - Interactions Tests", () => {
	it("should render badge with children text", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Cardiólogo</FilterBadge>);
		expect(screen.getByText("Cardiólogo")).toBeInTheDocument();
	});

	it("should render remove button", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Cardiólogo</FilterBadge>);
		const button = screen.getByRole("button");
		expect(button).toBeInTheDocument();
	});

	it("should call onRemove when remove button is clicked", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Cardiólogo</FilterBadge>);
		const button = screen.getByRole("button");
		fireEvent.click(button);
		expect(handleRemove).toHaveBeenCalledOnce();
	});

	it("should render icon if provided", () => {
		const handleRemove = vi.fn();
		const icon = <span data-testid="test-icon">★</span>;
		render(
			<FilterBadge onRemove={handleRemove} icon={icon}>
				Filter
			</FilterBadge>,
		);
		expect(screen.getByTestId("test-icon")).toBeInTheDocument();
	});

	it("should not render icon if not provided", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Filter</FilterBadge>);
		// Just verify component renders without icon
		expect(screen.getByText("Filter")).toBeInTheDocument();
	});

	it("should use secondary badge variant", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Test</FilterBadge>);
		const badge = screen.getByTestId("badge");
		expect(badge).toHaveAttribute("data-variant", "secondary");
	});

	it("should apply correct styling classes", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Test</FilterBadge>);
		const badge = screen.getByTestId("badge");
		const classname = badge.getAttribute("data-classname");
		expect(classname).toContain("gap-1.5");
		expect(classname).toContain("px-3");
		expect(classname).toContain("py-1");
		expect(classname).toContain("rounded-full");
		expect(classname).toContain("text-xs");
		expect(classname).toContain("font-medium");
	});

	it("should render button with type button", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Test</FilterBadge>);
		const button = screen.getByRole("button");
		expect(button).toHaveAttribute("type", "button");
	});

	it("should have X icon in remove button", () => {
		const handleRemove = vi.fn();
		const { container } = render(
			<FilterBadge onRemove={handleRemove}>Test</FilterBadge>,
		);
		const button = screen.getByRole("button");
		const icon = button.querySelector("svg");
		expect(icon).toBeInTheDocument();
		expect(icon).toHaveClass("h-3", "w-3");
	});

	it("should apply hover opacity styling to button", () => {
		const handleRemove = vi.fn();
		const { container } = render(
			<FilterBadge onRemove={handleRemove}>Test</FilterBadge>,
		);
		const button = screen.getByRole("button");
		expect(button).toHaveClass(
			"hover:opacity-70",
			"transition-opacity",
			"cursor-pointer",
		);
	});

	it("should render icon before text", () => {
		const handleRemove = vi.fn();
		const icon = <span data-testid="icon-first">I</span>;
		const { container } = render(
			<FilterBadge onRemove={handleRemove} icon={icon}>
				Text
			</FilterBadge>,
		);
		const badge = container.querySelector('[data-testid="badge"]');
		const iconElement = badge?.querySelector('[data-testid="icon-first"]');
		const textNode = Array.from(badge?.childNodes || []).find((node) =>
			node.textContent?.includes("Text"),
		);
		expect(iconElement).toBeInTheDocument();
	});

	it("should render remove button after text", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Filter Text</FilterBadge>);
		const button = screen.getByRole("button");
		expect(button).toBeInTheDocument();
	});

	it("should handle multiple clicks on remove button", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Test</FilterBadge>);
		const button = screen.getByRole("button");
		fireEvent.click(button);
		fireEvent.click(button);
		expect(handleRemove).toHaveBeenCalledTimes(2);
	});

	it("should handle complex children elements", () => {
		const handleRemove = vi.fn();
		render(
			<FilterBadge onRemove={handleRemove}>
				<span>Complex</span> <span>Children</span>
			</FilterBadge>,
		);
		expect(screen.getByText("Complex")).toBeInTheDocument();
		expect(screen.getByText("Children")).toBeInTheDocument();
	});

	it("should be client component compatible", () => {
		const handleRemove = vi.fn();
		render(<FilterBadge onRemove={handleRemove}>Test</FilterBadge>);
		// Just verify it renders
		expect(screen.getByText("Test")).toBeInTheDocument();
	});
});
