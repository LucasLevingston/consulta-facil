import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ScrollArea, ScrollBar } from "./scroll-area";

vi.mock("radix-ui", () => ({
	ScrollArea: {
		Root: ({
			children,
			className,
			...props
		}: {
			children: React.ReactNode;
			className?: string;
		}) => (
			<div data-testid="scroll-area-root" className={className} {...props}>
				{children}
			</div>
		),
		Viewport: ({
			children,
			className,
			...props
		}: {
			children: React.ReactNode;
			className?: string;
		}) => (
			<div data-testid="scroll-area-viewport" className={className} {...props}>
				{children}
			</div>
		),
		ScrollAreaScrollbar: ({
			children,
			className,
			orientation,
			...props
		}: {
			children: React.ReactNode;
			className?: string;
			orientation?: string;
		}) => (
			<div
				data-testid="scroll-area-scrollbar"
				data-orientation={orientation}
				className={className}
				{...props}
			>
				{children}
			</div>
		),
		ScrollAreaThumb: ({ className, ...props }: { className?: string }) => (
			<div data-testid="scroll-area-thumb" className={className} {...props} />
		),
		Corner: () => <div data-testid="scroll-area-corner" />,
	},
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes
			.filter((c) => typeof c === "string")
			.join(" ")
			.trim();
	},
}));

describe("ScrollArea Components", () => {
	it("renders ScrollArea root component", () => {
		const { container } = render(
			<ScrollArea>
				<div>content</div>
			</ScrollArea>,
		);

		const root = screen.getByTestId("scroll-area-root");
		expect(root).toBeInTheDocument();
		expect(root).toHaveAttribute("data-slot", "scroll-area");
	});

	it("renders ScrollArea with children", () => {
		render(
			<ScrollArea>
				<div>Scrollable Content</div>
			</ScrollArea>,
		);

		expect(screen.getByText("Scrollable Content")).toBeInTheDocument();
	});

	it("applies custom className to ScrollArea", () => {
		render(
			<ScrollArea className="custom-scroll">
				<div>content</div>
			</ScrollArea>,
		);

		const root = screen.getByTestId("scroll-area-root");
		expect(root).toHaveClass("custom-scroll");
	});

	it("renders ScrollArea with viewport", () => {
		render(
			<ScrollArea>
				<div>content</div>
			</ScrollArea>,
		);

		const viewport = screen.getByTestId("scroll-area-viewport");
		expect(viewport).toBeInTheDocument();
		expect(viewport).toHaveAttribute("data-slot", "scroll-area-viewport");
	});

	it("renders ScrollBar with default vertical orientation", () => {
		render(
			<ScrollArea>
				<div>content</div>
			</ScrollArea>,
		);

		const scrollbar = screen.getByTestId("scroll-area-scrollbar");
		expect(scrollbar).toBeInTheDocument();
		expect(scrollbar).toHaveAttribute("data-orientation", "vertical");
		expect(scrollbar).toHaveAttribute("data-slot", "scroll-area-scrollbar");
	});

	it("renders ScrollBar with horizontal orientation", () => {
		const { container } = render(<ScrollBar orientation="horizontal" />);

		const scrollbar = screen.getByTestId("scroll-area-scrollbar");
		expect(scrollbar).toHaveAttribute("data-orientation", "horizontal");
	});

	it("renders ScrollBar with thumb", () => {
		render(
			<ScrollArea>
				<div>content</div>
			</ScrollArea>,
		);

		const thumb = screen.getByTestId("scroll-area-thumb");
		expect(thumb).toBeInTheDocument();
		expect(thumb).toHaveAttribute("data-slot", "scroll-area-thumb");
	});

	it("renders ScrollArea corner component", () => {
		render(
			<ScrollArea>
				<div>content</div>
			</ScrollArea>,
		);

		const corner = screen.getByTestId("scroll-area-corner");
		expect(corner).toBeInTheDocument();
	});

	it("renders ScrollArea with multiple children", () => {
		render(
			<ScrollArea>
				<div>First Item</div>
				<div>Second Item</div>
				<div>Third Item</div>
			</ScrollArea>,
		);

		expect(screen.getByText("First Item")).toBeInTheDocument();
		expect(screen.getByText("Second Item")).toBeInTheDocument();
		expect(screen.getByText("Third Item")).toBeInTheDocument();
	});

	it("applies relative positioning to ScrollArea", () => {
		render(
			<ScrollArea>
				<div>content</div>
			</ScrollArea>,
		);

		const root = screen.getByTestId("scroll-area-root");
		expect(root).toHaveClass("relative");
	});

	it("applies className to ScrollBar", () => {
		const { container } = render(<ScrollBar className="custom-scrollbar" />);

		const scrollbar = screen.getByTestId("scroll-area-scrollbar");
		expect(scrollbar).toHaveClass("custom-scrollbar");
	});

	it("renders nested scrollable content", () => {
		render(
			<ScrollArea>
				<div>
					<div>Nested Item 1</div>
					<div>Nested Item 2</div>
					<div>Nested Item 3</div>
				</div>
			</ScrollArea>,
		);

		expect(screen.getByText("Nested Item 1")).toBeInTheDocument();
		expect(screen.getByText("Nested Item 2")).toBeInTheDocument();
		expect(screen.getByText("Nested Item 3")).toBeInTheDocument();
	});

	it("renders ScrollArea with complex content structure", () => {
		render(
			<ScrollArea className="h-64">
				<div>
					<div>
						<h2>Title</h2>
						<p>Paragraph 1</p>
						<p>Paragraph 2</p>
					</div>
				</div>
			</ScrollArea>,
		);

		expect(screen.getByText("Title")).toBeInTheDocument();
		expect(screen.getByText("Paragraph 1")).toBeInTheDocument();
		expect(screen.getByText("Paragraph 2")).toBeInTheDocument();
	});

	it("renders ScrollBar with correct data slot attribute", () => {
		const { container } = render(<ScrollBar orientation="vertical" />);

		const scrollbar = screen.getByTestId("scroll-area-scrollbar");
		expect(scrollbar).toHaveAttribute("data-slot", "scroll-area-scrollbar");
	});
});
