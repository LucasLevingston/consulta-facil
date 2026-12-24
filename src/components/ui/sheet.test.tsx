import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, ...props }: unknown) => (
		<button type="button" {...props}>
			{children}
		</button>
	),
}));

vi.mock("@remixicon/react", () => ({
	RiCloseLine: () => <div data-testid="close-icon">✕</div>,
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes
			.filter((c) => typeof c === "string")
			.join(" ")
			.trim();
	},
}));

vi.mock("radix-ui", () => ({
	Dialog: {
		Root: ({ children, ...props }: unknown) => (
			<div data-testid="sheet-root" {...props}>
				{children}
			</div>
		),
		Trigger: ({ children, ...props }: unknown) => (
			<button type="button" data-testid="sheet-trigger" {...props}>
				{children}
			</button>
		),
		Close: ({ children, asChild, ...props }: unknown) => {
			if (asChild) {
				return children;
			}
			return (
				<button type="button" data-testid="sheet-close" {...props}>
					{children}
				</button>
			);
		},
		Portal: ({ children, ...props }: unknown) => (
			<div data-testid="sheet-portal" {...props}>
				{children}
			</div>
		),
		Overlay: ({ children, ...props }: unknown) => (
			<div data-testid="sheet-overlay" {...props}>
				{children}
			</div>
		),
		Content: ({ children, ...props }: unknown) => (
			<div data-testid="sheet-content" {...props}>
				{children}
			</div>
		),
		Title: ({ children, ...props }: unknown) => (
			<h2 data-testid="sheet-title" {...props}>
				{children}
			</h2>
		),
		Description: ({ children, ...props }: unknown) => (
			<p data-testid="sheet-description" {...props}>
				{children}
			</p>
		),
	},
}));

import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "./sheet";

describe("Sheet Components", () => {
	describe("Sheet", () => {
		it("renders Sheet root component", () => {
			const { container } = render(
				<Sheet>
					<div>content</div>
				</Sheet>,
			);
			expect(screen.getByTestId("sheet-root")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			render(
				<Sheet>
					<div>content</div>
				</Sheet>,
			);
			expect(screen.getByTestId("sheet-root")).toHaveAttribute(
				"data-slot",
				"sheet",
			);
		});

		it("passes through props to root", () => {
			render(
				<Sheet data-custom="test">
					<div>content</div>
				</Sheet>,
			);
			expect(screen.getByTestId("sheet-root")).toHaveAttribute(
				"data-custom",
				"test",
			);
		});
	});

	describe("SheetTrigger", () => {
		it("renders trigger with data-slot", () => {
			render(<SheetTrigger>Open</SheetTrigger>);
			expect(screen.getByTestId("sheet-trigger")).toHaveAttribute(
				"data-slot",
				"sheet-trigger",
			);
		});

		it("renders trigger content", () => {
			render(<SheetTrigger>Click me</SheetTrigger>);
			expect(screen.getByText("Click me")).toBeInTheDocument();
		});
	});

	describe("SheetClose", () => {
		it("renders close button", () => {
			render(<SheetClose>Close</SheetClose>);
			expect(screen.getByTestId("sheet-close")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			render(<SheetClose>Close</SheetClose>);
			expect(screen.getByTestId("sheet-close")).toHaveAttribute(
				"data-slot",
				"sheet-close",
			);
		});
	});

	describe("SheetContent", () => {
		it("renders content with default side", () => {
			render(<SheetContent>Content</SheetContent>);
			expect(screen.getByTestId("sheet-content")).toHaveAttribute(
				"data-side",
				"right",
			);
		});

		it("renders content with top side", () => {
			render(<SheetContent side="top">Content</SheetContent>);
			expect(screen.getByTestId("sheet-content")).toHaveAttribute(
				"data-side",
				"top",
			);
		});

		it("renders content with left side", () => {
			render(<SheetContent side="left">Content</SheetContent>);
			expect(screen.getByTestId("sheet-content")).toHaveAttribute(
				"data-side",
				"left",
			);
		});

		it("renders content with bottom side", () => {
			render(<SheetContent side="bottom">Content</SheetContent>);
			expect(screen.getByTestId("sheet-content")).toHaveAttribute(
				"data-side",
				"bottom",
			);
		});

		it("renders close button by default", () => {
			render(<SheetContent>Content</SheetContent>);
			expect(screen.getByRole("button")).toBeInTheDocument();
		});

		it("hides close button when showCloseButton is false", () => {
			render(<SheetContent showCloseButton={false}>Content</SheetContent>);
			const buttons = screen.queryAllByRole("button");
			expect(buttons.length).toBe(0);
		});

		it("renders children content", () => {
			render(
				<SheetContent>
					<div>Sheet body</div>
				</SheetContent>,
			);
			expect(screen.getByText("Sheet body")).toBeInTheDocument();
		});

		it("applies data-slot attribute", () => {
			render(<SheetContent>Content</SheetContent>);
			expect(screen.getByTestId("sheet-content")).toHaveAttribute(
				"data-slot",
				"sheet-content",
			);
		});
	});

	describe("SheetHeader", () => {
		it("renders header with data-slot", () => {
			render(<SheetHeader data-testid="sheet-header">Header</SheetHeader>);
			expect(screen.getByTestId("sheet-header")).toHaveAttribute(
				"data-slot",
				"sheet-header",
			);
		});

		it("renders header with custom className", () => {
			render(
				<SheetHeader data-testid="sheet-header" className="custom">
					Header
				</SheetHeader>,
			);
			expect(screen.getByTestId("sheet-header")).toHaveClass("custom");
		});
	});

	describe("SheetFooter", () => {
		it("renders footer with data-slot", () => {
			render(<SheetFooter data-testid="sheet-footer">Footer</SheetFooter>);
			expect(screen.getByTestId("sheet-footer")).toHaveAttribute(
				"data-slot",
				"sheet-footer",
			);
		});

		it("renders footer with custom className", () => {
			render(
				<SheetFooter data-testid="sheet-footer" className="custom">
					Footer
				</SheetFooter>,
			);
			expect(screen.getByTestId("sheet-footer")).toHaveClass("custom");
		});
	});

	describe("SheetTitle", () => {
		it("renders title with data-slot", () => {
			render(<SheetTitle>Title</SheetTitle>);
			expect(screen.getByTestId("sheet-title")).toHaveAttribute(
				"data-slot",
				"sheet-title",
			);
		});

		it("renders title text", () => {
			render(<SheetTitle>My Title</SheetTitle>);
			expect(screen.getByText("My Title")).toBeInTheDocument();
		});
	});

	describe("SheetDescription", () => {
		it("renders description with data-slot", () => {
			render(<SheetDescription>Description</SheetDescription>);
			expect(screen.getByTestId("sheet-description")).toHaveAttribute(
				"data-slot",
				"sheet-description",
			);
		});

		it("renders description text", () => {
			render(<SheetDescription>My description</SheetDescription>);
			expect(screen.getByText("My description")).toBeInTheDocument();
		});
	});
});
