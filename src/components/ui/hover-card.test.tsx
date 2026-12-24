import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";

vi.mock("radix-ui", () => ({
	HoverCard: {
		Root: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<div data-slot="hover-card" {...props}>
				{children}
			</div>
		),
		Trigger: ({
			children,
			...props
		}: {
			children?: React.ReactNode;
			[key: string]: unknown;
		}) => (
			<button data-slot="hover-card-trigger" type="button" {...props}>
				{children}
			</button>
		),
		Portal: ({ children }: { children?: React.ReactNode }) => (
			<div data-slot="hover-card-portal">{children}</div>
		),
		Content: ({
			children,
			className,
			...props
		}: {
			children?: React.ReactNode;
			className?: string;
			[key: string]: unknown;
		}) => (
			<div data-slot="hover-card-content" className={className} {...props}>
				{children}
			</div>
		),
	},
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes.filter(Boolean).join(" ");
	},
}));

describe("HoverCard components", () => {
	it("renders HoverCard root", () => {
		const { container } = render(<HoverCard>Content</HoverCard>);
		const hoverCard = container.querySelector("[data-slot='hover-card']");
		expect(hoverCard).toBeInTheDocument();
	});

	it("renders HoverCardTrigger button", () => {
		const { container } = render(<HoverCardTrigger>Hover me</HoverCardTrigger>);
		const trigger = container.querySelector("[data-slot='hover-card-trigger']");
		expect(trigger).toBeInTheDocument();
		expect(trigger?.tagName).toBe("BUTTON");
	});

	it("renders HoverCardContent with portal", () => {
		const { container } = render(
			<HoverCard>
				<HoverCardTrigger>Trigger</HoverCardTrigger>
				<HoverCardContent>Content</HoverCardContent>
			</HoverCard>,
		);
		const portal = container.querySelector("[data-slot='hover-card-portal']");
		expect(portal).toBeInTheDocument();
	});

	it("applies default alignment to HoverCardContent", () => {
		const { container } = render(<HoverCardContent>Content</HoverCardContent>);
		const content = container.querySelector("[data-slot='hover-card-content']");
		expect(content).toBeInTheDocument();
	});

	it("applies custom className to HoverCardContent", () => {
		const { container } = render(
			<HoverCardContent className="custom-class">Content</HoverCardContent>,
		);
		const content = container.querySelector("[data-slot='hover-card-content']");
		expect(content).toHaveClass("custom-class");
	});

	it("applies default styling classes to HoverCardContent", () => {
		const { container } = render(
			<HoverCardContent>Styled Content</HoverCardContent>,
		);
		const content = container.querySelector("[data-slot='hover-card-content']");
		expect(content).toHaveClass("z-50", "rounded-lg", "bg-popover");
	});

	it("passes custom props through components", () => {
		const { container } = render(
			<HoverCard data-testid="test-hover-card">
				<HoverCardContent data-testid="test-content">Test</HoverCardContent>
			</HoverCard>,
		);
		expect(
			container.querySelector("[data-testid='test-hover-card']"),
		).toBeInTheDocument();
		expect(
			container.querySelector("[data-testid='test-content']"),
		).toBeInTheDocument();
	});
});
