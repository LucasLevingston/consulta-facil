import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
} from "./dialog";

vi.mock("radix-ui", () => {
	// biome-ignore lint/suspicious/noExplicitAny: test mock
	const React = require("react") as any;
	return {
		Dialog: {
			Root: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dialog" {...props}>
					{children}
				</div>
			),
			Trigger: ({ children, ...props }: { children: React.ReactNode }) => (
				<button data-slot="dialog-trigger" type="button" {...props}>
					{children}
				</button>
			),
			Portal: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="dialog-portal">{children}</div>
			),
			Content: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dialog-content" {...props}>
					{children}
				</div>
			),
			Overlay: ({ children, ...props }: { children: React.ReactNode }) => (
				<div data-slot="dialog-overlay" {...props}>
					{children}
				</div>
			),
			Close: ({ children, ...props }: { children: React.ReactNode }) => (
				<button data-slot="dialog-close" type="button" {...props}>
					{children}
				</button>
			),
			Title: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="dialog-title">{children}</div>
			),
			Description: ({ children }: { children: React.ReactNode }) => (
				<div data-slot="dialog-description">{children}</div>
			),
		} as never,
	};
});

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, ...props }: { children?: React.ReactNode }) => (
		<button data-testid="button-mock" type="button" {...props}>
			{children}
		</button>
	),
}));

vi.mock("@remixicon/react", () => ({
	RiCloseLine: () => <span data-testid="close-icon">X</span>,
}));

describe("Dialog components", () => {
	it("renders Dialog wrapper with correct slot", () => {
		const { container } = render(
			<Dialog open={true}>
				<div>Content</div>
			</Dialog>,
		);

		expect(container.querySelector('[data-slot="dialog"]')).toBeInTheDocument();
		expect(screen.getByText("Content")).toBeInTheDocument();
	});

	it("renders DialogTrigger button", () => {
		const { container } = render(
			<DialogTrigger>
				<button type="button">Open</button>
			</DialogTrigger>,
		);

		expect(
			container.querySelector('[data-slot="dialog-trigger"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Open")).toBeInTheDocument();
	});

	it("renders DialogPortal", () => {
		const { container } = render(
			<DialogPortal>
				<div>Portal content</div>
			</DialogPortal>,
		);

		expect(
			container.querySelector('[data-slot="dialog-portal"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Portal content")).toBeInTheDocument();
	});

	it("renders DialogClose button", () => {
		const { container } = render(
			<DialogClose>
				<button type="button">Close</button>
			</DialogClose>,
		);

		expect(
			container.querySelector('[data-slot="dialog-close"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Close")).toBeInTheDocument();
	});

	it("renders DialogOverlay with correct slot", () => {
		const { container } = render(
			<DialogOverlay>
				<div>Overlay content</div>
			</DialogOverlay>,
		);

		expect(
			container.querySelector('[data-slot="dialog-overlay"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Overlay content")).toBeInTheDocument();
	});

	it("renders DialogContent with children", () => {
		const { container } = render(
			<DialogContent showCloseButton={false}>
				<div>Dialog content</div>
			</DialogContent>,
		);

		expect(
			container.querySelector('[data-slot="dialog-content"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Dialog content")).toBeInTheDocument();
	});

	it("renders close button in DialogContent when showCloseButton is true", () => {
		render(
			<DialogContent showCloseButton={true}>
				<div>Content</div>
			</DialogContent>,
		);

		const buttons = screen.getAllByTestId("button-mock");
		expect(buttons.length).toBeGreaterThan(0);
	});

	it("renders DialogHeader as a div container", () => {
		render(
			<DialogHeader>
				<div>Header content</div>
			</DialogHeader>,
		);

		expect(screen.getByText("Header content")).toBeInTheDocument();
	});

	it("renders DialogTitle with correct slot", () => {
		const { container } = render(<DialogTitle>Dialog Title</DialogTitle>);

		expect(
			container.querySelector('[data-slot="dialog-title"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Dialog Title")).toBeInTheDocument();
	});

	it("renders DialogDescription with correct slot", () => {
		const { container } = render(
			<DialogDescription>Dialog description text</DialogDescription>,
		);

		expect(
			container.querySelector('[data-slot="dialog-description"]'),
		).toBeInTheDocument();
		expect(screen.getByText("Dialog description text")).toBeInTheDocument();
	});

	it("renders DialogFooter with children", () => {
		render(
			<DialogFooter showCloseButton={false}>
				<button type="button">Save</button>
			</DialogFooter>,
		);

		expect(screen.getByText("Save")).toBeInTheDocument();
	});

	it("renders close button in DialogFooter when showCloseButton is true", () => {
		render(
			<DialogFooter showCloseButton={true}>
				<button type="button">Save</button>
			</DialogFooter>,
		);

		const buttons = screen.getAllByTestId("button-mock");
		expect(buttons.length).toBeGreaterThan(0);
	});

	it("applies custom className to DialogContent", () => {
		const { container } = render(
			<DialogContent className="custom-dialog" showCloseButton={false}>
				Content
			</DialogContent>,
		);

		const dialogContent = container.querySelector(
			'[data-slot="dialog-content"]',
		);
		expect(dialogContent).toHaveClass("custom-dialog");
	});

	it("keeps sm:max-w-md and data-open:animate-in as separate class tokens in DialogContent", () => {
		const { container } = render(
			<DialogContent showCloseButton={false}>Content</DialogContent>,
		);

		const dialogContent = container.querySelector(
			'[data-slot="dialog-content"]',
		) as HTMLElement;
		const tokens = dialogContent.className.split(/\s+/);
		expect(tokens).toContain("sm:max-w-md");
		expect(tokens).toContain("data-open:animate-in");
		expect(dialogContent.className).not.toContain("sm:max-w-mddata-open");
	});

	it("applies custom className to DialogHeader", () => {
		const { container } = render(
			<DialogHeader className="custom-header">
				<div>Header</div>
			</DialogHeader>,
		);

		const header = container.firstChild as HTMLElement;
		expect(header).toHaveClass("custom-header");
	});
});
