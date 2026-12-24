import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "./empty";

describe("Empty Components", () => {
	describe("Empty", () => {
		it("renders with data-slot attribute", () => {
			const { container } = render(<Empty>Test content</Empty>);
			const emptyDiv = container.querySelector('[data-slot="empty"]');
			expect(emptyDiv).toBeInTheDocument();
		});

		it("renders children inside the div", () => {
			render(<Empty>Test content</Empty>);
			expect(screen.getByText("Test content")).toBeInTheDocument();
		});

		it("applies default classes", () => {
			const { container } = render(<Empty>Content</Empty>);
			const emptyDiv = container.querySelector('[data-slot="empty"]');
			expect(emptyDiv).toHaveClass("flex");
			expect(emptyDiv).toHaveClass("w-full");
			expect(emptyDiv).toHaveClass("flex-col");
		});

		it("accepts custom className", () => {
			const { container } = render(
				<Empty className="custom-class">Content</Empty>,
			);
			const emptyDiv = container.querySelector('[data-slot="empty"]');
			expect(emptyDiv).toHaveClass("custom-class");
		});

		it("accepts HTML attributes", () => {
			const { container } = render(
				<Empty role="region" aria-label="Empty state">
					Content
				</Empty>,
			);
			const emptyDiv = container.querySelector('[data-slot="empty"]');
			expect(emptyDiv).toHaveAttribute("role", "region");
			expect(emptyDiv).toHaveAttribute("aria-label", "Empty state");
		});
	});

	describe("EmptyHeader", () => {
		it("renders with data-slot attribute", () => {
			const { container } = render(<EmptyHeader>Header</EmptyHeader>);
			const headerDiv = container.querySelector('[data-slot="empty-header"]');
			expect(headerDiv).toBeInTheDocument();
		});

		it("renders children", () => {
			render(<EmptyHeader>Test header</EmptyHeader>);
			expect(screen.getByText("Test header")).toBeInTheDocument();
		});

		it("applies header classes", () => {
			const { container } = render(<EmptyHeader>Header</EmptyHeader>);
			const headerDiv = container.querySelector('[data-slot="empty-header"]');
			expect(headerDiv).toHaveClass("flex");
			expect(headerDiv).toHaveClass("flex-col");
			expect(headerDiv).toHaveClass("gap-2");
		});
	});

	describe("EmptyMedia", () => {
		it("renders with default variant", () => {
			const { container } = render(<EmptyMedia />);
			const mediaDiv = container.querySelector('[data-slot="empty-icon"]');
			expect(mediaDiv).toBeInTheDocument();
			expect(mediaDiv).toHaveAttribute("data-variant", "default");
		});

		it("renders with icon variant", () => {
			const { container } = render(<EmptyMedia variant="icon" />);
			const mediaDiv = container.querySelector('[data-slot="empty-icon"]');
			expect(mediaDiv).toHaveAttribute("data-variant", "icon");
		});

		it("applies correct classes for default variant", () => {
			const { container } = render(<EmptyMedia />);
			const mediaDiv = container.querySelector('[data-slot="empty-icon"]');
			expect(mediaDiv).toHaveClass("flex");
			expect(mediaDiv).toHaveClass("shrink-0");
		});

		it("accepts children", () => {
			const { container } = render(
				<EmptyMedia>
					{/* biome-ignore lint/performance/noImgElement: mock */}
					<img src="icon.svg" alt="icon" />
				</EmptyMedia>,
			);
			const img = container.querySelector("img");
			expect(img).toBeInTheDocument();
		});
	});

	describe("EmptyTitle", () => {
		it("renders with data-slot attribute", () => {
			const { container } = render(<EmptyTitle>Title</EmptyTitle>);
			const titleDiv = container.querySelector('[data-slot="empty-title"]');
			expect(titleDiv).toBeInTheDocument();
		});

		it("renders children", () => {
			render(<EmptyTitle>Test title</EmptyTitle>);
			expect(screen.getByText("Test title")).toBeInTheDocument();
		});

		it("applies title classes", () => {
			const { container } = render(<EmptyTitle>Title</EmptyTitle>);
			const titleDiv = container.querySelector('[data-slot="empty-title"]');
			expect(titleDiv).toHaveClass("font-heading");
			expect(titleDiv).toHaveClass("text-lg");
			expect(titleDiv).toHaveClass("font-medium");
		});

		it("accepts custom className", () => {
			const { container } = render(
				<EmptyTitle className="custom-title">Title</EmptyTitle>,
			);
			const titleDiv = container.querySelector('[data-slot="empty-title"]');
			expect(titleDiv).toHaveClass("custom-title");
		});
	});

	describe("EmptyDescription", () => {
		it("renders with data-slot attribute", () => {
			const { container } = render(
				<EmptyDescription>Description</EmptyDescription>,
			);
			const descDiv = container.querySelector(
				'[data-slot="empty-description"]',
			);
			expect(descDiv).toBeInTheDocument();
		});

		it("renders children", () => {
			render(<EmptyDescription>Test description</EmptyDescription>);
			expect(screen.getByText("Test description")).toBeInTheDocument();
		});

		it("applies description classes", () => {
			const { container } = render(
				<EmptyDescription>Description</EmptyDescription>,
			);
			const descDiv = container.querySelector(
				'[data-slot="empty-description"]',
			);
			expect(descDiv).toHaveClass("text-sm/relaxed");
			expect(descDiv).toHaveClass("text-muted-foreground");
		});
	});

	describe("EmptyContent", () => {
		it("renders with data-slot attribute", () => {
			const { container } = render(<EmptyContent>Content</EmptyContent>);
			const contentDiv = container.querySelector('[data-slot="empty-content"]');
			expect(contentDiv).toBeInTheDocument();
		});

		it("renders children", () => {
			render(<EmptyContent>Test content</EmptyContent>);
			expect(screen.getByText("Test content")).toBeInTheDocument();
		});

		it("applies content classes", () => {
			const { container } = render(<EmptyContent>Content</EmptyContent>);
			const contentDiv = container.querySelector('[data-slot="empty-content"]');
			expect(contentDiv).toHaveClass("flex");
			expect(contentDiv).toHaveClass("w-full");
			expect(contentDiv).toHaveClass("flex-col");
			expect(contentDiv).toHaveClass("gap-4");
		});
	});
});
