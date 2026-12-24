import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes
			.filter((c) => typeof c === "string")
			.join(" ")
			.trim();
	},
}));

vi.mock("@/components/ui/toggle", () => ({
	toggleVariants: (_props?: unknown) => "toggle-classes",
}));

vi.mock("radix-ui", () => ({
	ToggleGroup: {
		Root: ({ children, ...props }: unknown) => (
			<div data-testid="toggle-group-root" {...props}>
				{children}
			</div>
		),
		Item: ({ children, ...props }: unknown) => (
			<button type="button" data-testid="toggle-group-item" {...props}>
				{children}
			</button>
		),
	},
}));

import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

describe("ToggleGroup Components", () => {
	describe("ToggleGroup", () => {
		it("renders toggle group root", () => {
			render(<ToggleGroup>content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			render(<ToggleGroup>content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-slot",
				"toggle-group",
			);
		});

		it("applies variant prop", () => {
			render(<ToggleGroup variant="outline">content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-variant",
				"outline",
			);
		});

		it("applies custom variant", () => {
			render(<ToggleGroup variant="solid">content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-variant",
				"solid",
			);
		});

		it("applies size prop", () => {
			render(<ToggleGroup size="lg">content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-size",
				"lg",
			);
		});

		it("applies custom size", () => {
			render(<ToggleGroup size="sm">content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-size",
				"sm",
			);
		});

		it("applies default spacing", () => {
			render(<ToggleGroup>content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-spacing",
				"2",
			);
		});

		it("applies custom spacing", () => {
			render(<ToggleGroup spacing={4}>content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-spacing",
				"4",
			);
		});

		it("applies default orientation", () => {
			render(<ToggleGroup>content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-orientation",
				"horizontal",
			);
		});

		it("applies vertical orientation", () => {
			render(<ToggleGroup orientation="vertical">content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-orientation",
				"vertical",
			);
		});

		it("sets gap CSS variable based on spacing", () => {
			render(<ToggleGroup spacing={8}>content</ToggleGroup>);
			const root = screen.getByTestId("toggle-group-root");
			expect(root).toHaveStyle("--gap: 8");
		});

		it("accepts custom className", () => {
			render(<ToggleGroup className="custom-group">content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveClass(
				"custom-group",
			);
		});

		it("applies flex layout classes", () => {
			render(<ToggleGroup>content</ToggleGroup>);
			const root = screen.getByTestId("toggle-group-root");
			expect(root).toHaveClass("flex");
			expect(root).toHaveClass("w-fit");
		});

		it("renders children content", () => {
			render(
				<ToggleGroup>
					<div>Toggle items</div>
				</ToggleGroup>,
			);
			expect(screen.getByText("Toggle items")).toBeInTheDocument();
		});

		it("applies spacing=0 as outline variant", () => {
			render(
				<ToggleGroup spacing={0} variant="outline">
					content
				</ToggleGroup>,
			);
			const root = screen.getByTestId("toggle-group-root");
			expect(root).toHaveAttribute("data-spacing", "0");
			expect(root).toHaveAttribute("data-variant", "outline");
		});
	});

	describe("ToggleGroupItem", () => {
		it("renders toggle group item", () => {
			render(
				<ToggleGroup>
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			render(
				<ToggleGroup>
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveAttribute(
				"data-slot",
				"toggle-group-item",
			);
		});

		it("inherits variant from parent context", () => {
			render(
				<ToggleGroup variant="outline">
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveAttribute(
				"data-variant",
				"outline",
			);
		});

		it("uses provided variant", () => {
			render(
				<ToggleGroup variant="default">
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveAttribute(
				"data-variant",
				"default",
			);
		});

		it("inherits size from parent context", () => {
			render(
				<ToggleGroup size="lg">
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveAttribute(
				"data-size",
				"lg",
			);
		});

		it("uses provided size", () => {
			render(
				<ToggleGroup size="lg">
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveAttribute(
				"data-size",
				"lg",
			);
		});

		it("inherits spacing from parent context", () => {
			render(
				<ToggleGroup spacing={6}>
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveAttribute(
				"data-spacing",
				"6",
			);
		});

		it("renders item text", () => {
			render(
				<ToggleGroup>
					<ToggleGroupItem>Bold</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByText("Bold")).toBeInTheDocument();
		});

		it("accepts custom className", () => {
			render(
				<ToggleGroup>
					<ToggleGroupItem className="custom-item">Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveClass(
				"custom-item",
			);
		});

		it("applies shrink-0 class", () => {
			render(
				<ToggleGroup>
					<ToggleGroupItem>Item</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveClass("shrink-0");
		});

		it("renders multiple items", () => {
			render(
				<ToggleGroup>
					<ToggleGroupItem>Bold</ToggleGroupItem>
					<ToggleGroupItem>Italic</ToggleGroupItem>
					<ToggleGroupItem>Underline</ToggleGroupItem>
				</ToggleGroup>,
			);
			const items = screen.queryAllByTestId("toggle-group-item");
			expect(items).toHaveLength(3);
		});

		it("accepts value attribute", () => {
			render(
				<ToggleGroup>
					<ToggleGroupItem value="bold">Bold</ToggleGroupItem>
				</ToggleGroup>,
			);
			expect(screen.getByTestId("toggle-group-item")).toHaveAttribute(
				"value",
				"bold",
			);
		});
	});

	describe("ToggleGroup with vertical orientation", () => {
		it("sets orientation attribute for vertical layout", () => {
			render(<ToggleGroup orientation="vertical">content</ToggleGroup>);
			expect(screen.getByTestId("toggle-group-root")).toHaveAttribute(
				"data-orientation",
				"vertical",
			);
		});

		it("applies vertical CSS classes", () => {
			render(<ToggleGroup orientation="vertical">content</ToggleGroup>);
			const root = screen.getByTestId("toggle-group-root");
			expect(root).toHaveClass("data-vertical:flex-col");
		});
	});

	describe("ToggleGroup with zero spacing", () => {
		it("applies zero spacing variant classes", () => {
			render(<ToggleGroup spacing={0}>content</ToggleGroup>);
			const root = screen.getByTestId("toggle-group-root");
			expect(root).toHaveAttribute("data-spacing", "0");
		});

		it("item at first position renders correctly", () => {
			render(
				<ToggleGroup spacing={0} orientation="horizontal">
					<ToggleGroupItem>First</ToggleGroupItem>
					<ToggleGroupItem>Second</ToggleGroupItem>
				</ToggleGroup>,
			);
			const items = screen.queryAllByTestId("toggle-group-item");
			expect(items[0]).toBeInTheDocument();
			expect(items[0]).toHaveTextContent("First");
		});
	});
});
