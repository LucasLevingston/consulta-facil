import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FeatureBadge } from "./FeatureBadge";

vi.mock("@/components/ui/badge", () => ({
	Badge: ({
		variant,
		children,
	}: {
		variant: string;
		children: React.ReactNode;
	}) => (
		<div data-testid="badge" data-variant={variant}>
			{children}
		</div>
	),
}));

describe("FeatureBadge - Variants Tests", () => {
	it("should render included state for value 'true'", () => {
		render(<FeatureBadge value="true" />);
		expect(screen.getByText("Incluído")).toBeInTheDocument();
	});

	it("should render not included state for value 'false'", () => {
		render(<FeatureBadge value="false" />);
		expect(screen.getByText("Não incluído")).toBeInTheDocument();
	});

	it("should render as badge for custom string value", () => {
		render(<FeatureBadge value="Ilimitado" />);
		expect(screen.getByTestId("badge")).toBeInTheDocument();
		expect(screen.getByText("Ilimitado")).toBeInTheDocument();
	});

	it("should use correct styling for included state", () => {
		const { container } = render(<FeatureBadge value="true" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("text-emerald-600", "text-sm");
	});

	it("should use correct styling for not included state", () => {
		const { container } = render(<FeatureBadge value="false" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("text-muted-foreground", "text-sm");
	});

	it("should render flex container for boolean states", () => {
		const { container } = render(<FeatureBadge value="true" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("flex", "items-center", "gap-1");
	});

	it("should render icon for included state", () => {
		const { container } = render(<FeatureBadge value="true" />);
		const svg = container.querySelector("svg");
		expect(svg).toBeInTheDocument();
		expect(svg).toHaveClass("h-4", "w-4");
	});

	it("should render icon for not included state", () => {
		const { container } = render(<FeatureBadge value="false" />);
		const svg = container.querySelector("svg");
		expect(svg).toBeInTheDocument();
		expect(svg).toHaveClass("h-4", "w-4");
	});

	it("should render badge with secondary variant for custom values", () => {
		render(<FeatureBadge value="Customizado" />);
		const badge = screen.getByTestId("badge");
		expect(badge).toHaveAttribute("data-variant", "secondary");
	});

	it("should handle multiple word custom value", () => {
		render(<FeatureBadge value="Até 100 consultas" />);
		expect(screen.getByText("Até 100 consultas")).toBeInTheDocument();
	});

	it("should handle numeric string custom value", () => {
		render(<FeatureBadge value="50" />);
		expect(screen.getByText("50")).toBeInTheDocument();
	});

	it("should distinguish between string 'true' and string 'false'", () => {
		const { container: trueContainer } = render(<FeatureBadge value="true" />);
		expect(trueContainer.querySelector("span")).toHaveClass("text-emerald-600");

		const { container: falseContainer } = render(
			<FeatureBadge value="false" />,
		);
		expect(falseContainer.querySelector("span")).toHaveClass(
			"text-muted-foreground",
		);
	});

	it("should render correct spacing in included state", () => {
		const { container } = render(<FeatureBadge value="true" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("gap-1");
	});

	it("should render correct spacing in not included state", () => {
		const { container } = render(<FeatureBadge value="false" />);
		const span = container.querySelector("span");
		expect(span).toHaveClass("gap-1");
	});

	it("should render consistent small text size across all variants", () => {
		const { rerender, container: container1 } = render(
			<FeatureBadge value="true" />,
		);
		expect(container1.querySelector("span")).toHaveClass("text-sm");

		rerender(<FeatureBadge value="false" />);
		expect(container1.querySelector("span")).toHaveClass("text-sm");
	});

	it("should handle empty string custom value", () => {
		render(<FeatureBadge value="" />);
		const badge = screen.getByTestId("badge");
		expect(badge).toBeInTheDocument();
		expect(badge.textContent).toBe("");
	});

	it("should handle special characters in custom value", () => {
		render(<FeatureBadge value="Ilimitado (∞)" />);
		expect(screen.getByText("Ilimitado (∞)")).toBeInTheDocument();
	});
});
