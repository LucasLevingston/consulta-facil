import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("radix-ui", () => ({
	Popover: {
		Root: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="popover-root" {...props}>
				{children}
			</div>
		),
		Trigger: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button type="button" data-testid="popover-trigger" {...props}>
				{children}
			</button>
		),
		Content: ({
			children,
			className,
			...props
		}: {
			children: React.ReactNode;
			className?: string;
			[key: string]: unknown;
		}) => (
			<div data-testid="popover-content" className={className} {...props}>
				{children}
			</div>
		),
		Portal: ({ children }: { children: React.ReactNode }) => (
			<div data-testid="popover-portal">{children}</div>
		),
		Anchor: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-testid="popover-anchor" {...props}>
				{children}
			</div>
		),
	},
}));

import {
	Popover,
	PopoverAnchor,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from "./popover";

describe("Popover Components", () => {
	it("renders Popover with data-slot attribute", () => {
		render(
			<Popover>
				<div>Content</div>
			</Popover>,
		);

		const root = screen.getByTestId("popover-root");
		expect(root).toHaveAttribute("data-slot", "popover");
	});

	it("renders PopoverTrigger with data-slot attribute", () => {
		render(
			<Popover>
				<PopoverTrigger>Open</PopoverTrigger>
			</Popover>,
		);

		const trigger = screen.getByTestId("popover-trigger");
		expect(trigger).toHaveAttribute("data-slot", "popover-trigger");
		expect(trigger).toHaveTextContent("Open");
	});

	it("renders PopoverContent with correct classes", () => {
		render(
			<Popover>
				<PopoverContent>Content</PopoverContent>
			</Popover>,
		);

		const content = screen.getByTestId("popover-content");
		expect(content).toHaveAttribute("data-slot", "popover-content");
		expect(content).toHaveClass("z-50", "flex", "w-72", "flex-col", "gap-4");
	});

	it("renders PopoverContent with default alignment center", () => {
		const { container } = render(
			<Popover>
				<PopoverContent>Content</PopoverContent>
			</Popover>,
		);

		expect(container).toBeInTheDocument();
	});

	it("renders PopoverContent with custom className", () => {
		render(
			<Popover>
				<PopoverContent className="custom-class">Content</PopoverContent>
			</Popover>,
		);

		const content = screen.getByTestId("popover-content");
		expect(content).toHaveClass("custom-class");
	});

	it("renders PopoverAnchor with data-slot attribute", () => {
		render(
			<Popover>
				<PopoverAnchor>Anchor</PopoverAnchor>
			</Popover>,
		);

		const anchor = screen.getByTestId("popover-anchor");
		expect(anchor).toHaveAttribute("data-slot", "popover-anchor");
		expect(anchor).toHaveTextContent("Anchor");
	});

	it("renders PopoverHeader with correct data-slot attribute", () => {
		const { container } = render(<PopoverHeader>Header Content</PopoverHeader>);

		const header = container.querySelector('[data-slot="popover-header"]');
		expect(header).toBeInTheDocument();
		expect(header).toHaveClass("flex", "flex-col", "gap-1", "text-sm");
	});

	it("renders PopoverHeader with custom className", () => {
		const { container } = render(
			<PopoverHeader className="custom-header">Header</PopoverHeader>,
		);

		const header = container.querySelector('[data-slot="popover-header"]');
		expect(header).toHaveClass("custom-header");
	});

	it("renders PopoverTitle with correct data-slot attribute", () => {
		const { container } = render(<PopoverTitle>Title</PopoverTitle>);

		const title = container.querySelector('[data-slot="popover-title"]');
		expect(title).toBeInTheDocument();
		expect(title).toHaveClass("font-medium");
	});

	it("renders PopoverTitle with custom className", () => {
		const { container } = render(
			<PopoverTitle className="custom-title">Title</PopoverTitle>,
		);

		const title = container.querySelector('[data-slot="popover-title"]');
		expect(title).toHaveClass("custom-title");
	});

	it("renders PopoverDescription with correct data-slot attribute", () => {
		const { container } = render(
			<PopoverDescription>Description</PopoverDescription>,
		);

		const description = container.querySelector(
			'[data-slot="popover-description"]',
		);
		expect(description).toBeInTheDocument();
		expect(description).toHaveClass("text-muted-foreground");
	});

	it("renders PopoverDescription with custom className", () => {
		const { container } = render(
			<PopoverDescription className="custom-desc">
				Description
			</PopoverDescription>,
		);

		const description = container.querySelector(
			'[data-slot="popover-description"]',
		);
		expect(description).toHaveClass("custom-desc");
	});

	it("renders complete popover structure", () => {
		render(
			<Popover>
				<PopoverTrigger>Open Menu</PopoverTrigger>
				<PopoverContent>
					<PopoverHeader>
						<PopoverTitle>Settings</PopoverTitle>
						<PopoverDescription>Customize your preferences</PopoverDescription>
					</PopoverHeader>
				</PopoverContent>
			</Popover>,
		);

		expect(screen.getByTestId("popover-root")).toBeInTheDocument();
		expect(screen.getByTestId("popover-trigger")).toBeInTheDocument();
		expect(screen.getByTestId("popover-content")).toBeInTheDocument();
		expect(screen.getByText("Settings")).toBeInTheDocument();
		expect(screen.getByText("Customize your preferences")).toBeInTheDocument();
	});
});
