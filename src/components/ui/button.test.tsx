import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

vi.mock("radix-ui", () => ({
	Slot: {
		Root: ({
			children,
			...props
		}: {
			children: React.ReactNode;
			[key: string]: unknown;
		}) => <button {...props}>{children}</button>,
	},
}));

import { Button, buttonVariants } from "./button";

describe("Button", () => {
	it("renders button element with correct text", () => {
		render(<Button>Click me</Button>);
		expect(
			screen.getByRole("button", { name: "Click me" }),
		).toBeInTheDocument();
	});

	it("applies default variant class", () => {
		const { container } = render(<Button>Default</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-primary");
	});

	it("applies outline variant", () => {
		const { container } = render(<Button variant="outline">Outline</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("border-border");
	});

	it("applies ghost variant", () => {
		const { container } = render(<Button variant="ghost">Ghost</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("hover:bg-muted");
	});

	it("applies destructive variant", () => {
		const { container } = render(<Button variant="destructive">Delete</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-destructive/10");
	});

	it("applies link variant", () => {
		const { container } = render(<Button variant="link">Link</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("text-primary");
	});

	it("applies default size", () => {
		const { container } = render(<Button>Default Size</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("h-9");
	});

	it("applies sm size", () => {
		const { container } = render(<Button size="sm">Small</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("h-8");
	});

	it("applies lg size", () => {
		const { container } = render(<Button size="lg">Large</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("h-10");
	});

	it("applies icon size", () => {
		const { container } = render(<Button size="icon">🔍</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveClass("size-9");
	});

	it("sets data-slot attribute", () => {
		const { container } = render(<Button>Test</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveAttribute("data-slot", "button");
	});

	it("sets data-variant attribute", () => {
		const { container } = render(
			<Button variant="secondary">Secondary</Button>,
		);
		const button = container.querySelector("button");
		expect(button).toHaveAttribute("data-variant", "secondary");
	});

	it("sets data-size attribute", () => {
		const { container } = render(<Button size="xs">XS</Button>);
		const button = container.querySelector("button");
		expect(button).toHaveAttribute("data-size", "xs");
	});

	it("accepts disabled prop", () => {
		render(<Button disabled>Disabled</Button>);
		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
	});

	it("accepts onClick handler", () => {
		const handleClick = vi.fn();
		render(<Button onClick={handleClick}>Click</Button>);
		screen.getByRole("button").click();
		expect(handleClick).toHaveBeenCalledOnce();
	});

	it("accepts className prop", () => {
		const { container } = render(
			<Button className="custom-class">Custom</Button>,
		);
		const button = container.querySelector("button");
		expect(button).toHaveClass("custom-class");
	});

	it("applies secondary variant", () => {
		const { container } = render(
			<Button variant="secondary">Secondary</Button>,
		);
		const button = container.querySelector("button");
		expect(button).toHaveClass("bg-secondary");
	});
});
