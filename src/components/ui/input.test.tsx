import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => classes.filter(Boolean).join(" "),
}));

import { Input } from "./input";

describe("Input", () => {
	it("renders an input element with default type", () => {
		render(<Input data-testid="test-input" />);
		const input = screen.getByTestId("test-input");
		expect(input).toBeInTheDocument();
		expect(input.tagName).toBe("INPUT");
	});

	it("renders with text type by default", () => {
		render(<Input data-testid="test-input" />);
		const input = screen.getByTestId("test-input") as HTMLInputElement;
		expect(input.type).toBe("text");
	});

	it("renders with custom type attribute", () => {
		render(<Input type="password" data-testid="test-input" />);
		const input = screen.getByTestId("test-input") as HTMLInputElement;
		expect(input.type).toBe("password");
	});

	it("renders email input", () => {
		render(
			<Input type="email" placeholder="Enter email" data-testid="test-input" />,
		);
		const input = screen.getByTestId("test-input") as HTMLInputElement;
		expect(input.type).toBe("email");
	});

	it("renders number input", () => {
		render(<Input type="number" data-testid="test-input" />);
		const input = screen.getByTestId("test-input") as HTMLInputElement;
		expect(input.type).toBe("number");
	});

	it("sets placeholder text", () => {
		render(<Input placeholder="Enter your name" data-testid="test-input" />);
		const input = screen.getByTestId("test-input") as HTMLInputElement;
		expect(input.placeholder).toBe("Enter your name");
	});

	it("applies data-slot attribute", () => {
		const { container } = render(<Input data-testid="test-input" />);
		const input = container.querySelector("[data-slot='input']");
		expect(input).toBeInTheDocument();
	});

	it("accepts and applies custom className", () => {
		const { container } = render(
			<Input className="custom-class" data-testid="test-input" />,
		);
		const input = container.querySelector("input");
		expect(input).toHaveClass("custom-class");
	});

	it("supports disabled state", () => {
		render(<Input disabled data-testid="test-input" />);
		const input = screen.getByTestId("test-input") as HTMLInputElement;
		expect(input.disabled).toBe(true);
	});

	it("supports readonly state", () => {
		render(<Input readOnly data-testid="test-input" />);
		const input = screen.getByTestId("test-input") as HTMLInputElement;
		expect(input.readOnly).toBe(true);
	});

	it("renders with aria-invalid state", () => {
		const { container } = render(
			<Input aria-invalid="true" data-testid="test-input" />,
		);
		const input = container.querySelector("input");
		expect(input).toHaveAttribute("aria-invalid", "true");
	});
});
