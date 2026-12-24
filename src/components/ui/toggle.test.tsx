import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Toggle } from "./toggle";

vi.mock("class-variance-authority", () => ({
	cva: (base: string, _config: Record<string, unknown>) => {
		return (_props?: Record<string, unknown>) => base;
	},
}));

vi.mock("radix-ui", () => ({
	Toggle: {
		Root: ({
			children,
			onClick,
			disabled,
			className,
			"data-slot": dataSlot,
			...props
		}: {
			children?: React.ReactNode;
			onClick?: () => void;
			disabled?: boolean;
			className?: string;
			"data-slot"?: string;
			[key: string]: unknown;
		}) => (
			<button
				data-slot={dataSlot}
				className={className}
				onClick={onClick}
				disabled={disabled}
				type="button"
				{...props}
			>
				{children}
			</button>
		),
	},
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes.filter(Boolean).join(" ");
	},
}));

describe("Toggle", () => {
	it("renders a toggle button", () => {
		const { container } = render(<Toggle>Toggle</Toggle>);
		const button = container.querySelector("[data-slot='toggle']");
		expect(button).toBeInTheDocument();
		expect(button?.tagName).toBe("BUTTON");
	});

	it("displays toggle content", () => {
		render(<Toggle>Click me</Toggle>);
		expect(screen.getByText("Click me")).toBeInTheDocument();
	});

	it("applies default variant and size classes", () => {
		const { container } = render(<Toggle>Toggle</Toggle>);
		const button = container.querySelector("[data-slot='toggle']");
		expect(button).toHaveClass("inline-flex", "items-center", "justify-center");
	});

	it("applies custom variant", () => {
		const { container } = render(<Toggle variant="outline">Outlined</Toggle>);
		const button = container.querySelector("[data-slot='toggle']");
		expect(button).toBeInTheDocument();
	});

	it("applies custom size", () => {
		const { container } = render(<Toggle size="lg">Large</Toggle>);
		const button = container.querySelector("[data-slot='toggle']");
		expect(button).toBeInTheDocument();
	});

	it("responds to click events", async () => {
		const user = userEvent.setup();
		const { container } = render(<Toggle>Clickable</Toggle>);
		const button = container.querySelector("button");
		expect(button).toBeInTheDocument();
		await user.click(button!);
	});

	it("can be disabled", () => {
		const { container } = render(<Toggle disabled>Disabled</Toggle>);
		const button = container.querySelector("button");
		expect(button).toBeDisabled();
	});
});
