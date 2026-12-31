import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Spinner } from "./spinner";

vi.mock("@remixicon/react", () => ({
	RiLoaderLine: ({
		className,
		role,
		"aria-label": ariaLabel,
		...props
	}: Record<string, unknown>) => (
		<svg
			role={role}
			aria-label={ariaLabel}
			className={className}
			data-testid="loader-icon"
			{...props}
		/>
	),
}));

describe("Spinner", () => {
	it("renders a loader icon with status role", () => {
		render(<Spinner />);
		const icon = screen.getByRole("status");
		expect(icon).toBeInTheDocument();
	});

	it("has aria-label for accessibility", () => {
		render(<Spinner />);
		const icon = screen.getByTestId("loader-icon");
		expect(icon).toHaveAttribute("aria-label", "Carregando");
	});

	it("applies default size and animation classes", () => {
		render(<Spinner />);
		const icon = screen.getByTestId("loader-icon");
		expect(icon).toHaveClass("size-4", "animate-spin");
	});

	it("accepts and applies custom className", () => {
		render(<Spinner className="size-8 text-primary" />);
		const icon = screen.getByTestId("loader-icon");
		expect(icon).toHaveClass("size-8", "text-primary", "animate-spin");
	});

	it("renders without className when not provided", () => {
		const { container } = render(<Spinner />);
		const svg = container.querySelector("svg");
		expect(svg).toHaveClass("size-4");
	});
});
