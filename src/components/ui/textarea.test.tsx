import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return classes
			.filter((c) => typeof c === "string")
			.join(" ")
			.trim();
	},
}));

import { Textarea } from "./textarea";

describe("Textarea Component", () => {
	it("renders textarea element", () => {
		render(<Textarea data-testid="textarea" />);
		expect(screen.getByTestId("textarea")).toBeInTheDocument();
	});

	it("applies data-slot attribute", () => {
		render(<Textarea data-testid="textarea" />);
		expect(screen.getByTestId("textarea")).toHaveAttribute(
			"data-slot",
			"textarea",
		);
	});

	it("applies default styling classes", () => {
		render(<Textarea data-testid="textarea" />);
		const textarea = screen.getByTestId("textarea");
		expect(textarea).toHaveClass("rounded-md");
		expect(textarea).toHaveClass("border");
		expect(textarea).toHaveClass("min-h-16");
	});

	it("accepts placeholder text", () => {
		render(<Textarea placeholder="Enter text..." data-testid="textarea" />);
		expect(screen.getByTestId("textarea")).toHaveAttribute(
			"placeholder",
			"Enter text...",
		);
	});

	it("accepts and displays value", async () => {
		const user = userEvent.setup();
		render(<Textarea data-testid="textarea" defaultValue="initial text" />);
		const textarea = screen.getByTestId("textarea") as HTMLTextAreaElement;
		expect(textarea.value).toBe("initial text");
	});

	it("handles user input", async () => {
		const user = userEvent.setup();
		render(<Textarea data-testid="textarea" />);
		const textarea = screen.getByTestId("textarea") as HTMLTextAreaElement;
		await user.type(textarea, "Hello");
		expect(textarea.value).toBe("Hello");
	});

	it("accepts disabled prop", () => {
		render(<Textarea data-testid="textarea" disabled />);
		expect(screen.getByTestId("textarea")).toBeDisabled();
	});

	it("applies disabled styles", () => {
		render(<Textarea data-testid="textarea" disabled />);
		const textarea = screen.getByTestId("textarea");
		expect(textarea).toHaveClass("disabled:cursor-not-allowed");
		expect(textarea).toHaveClass("disabled:opacity-50");
	});

	it("accepts custom className", () => {
		render(<Textarea data-testid="textarea" className="custom-class" />);
		expect(screen.getByTestId("textarea")).toHaveClass("custom-class");
	});

	it("accepts aria-invalid prop", () => {
		render(<Textarea data-testid="textarea" aria-invalid="true" />);
		expect(screen.getByTestId("textarea")).toHaveAttribute(
			"aria-invalid",
			"true",
		);
	});

	it("applies error styling with aria-invalid", () => {
		render(<Textarea data-testid="textarea" aria-invalid="true" />);
		const textarea = screen.getByTestId("textarea");
		expect(textarea).toHaveClass("aria-invalid:border-destructive");
		expect(textarea).toHaveClass("aria-invalid:ring-destructive/20");
	});

	it("accepts name attribute", () => {
		render(<Textarea data-testid="textarea" name="description" />);
		expect(screen.getByTestId("textarea")).toHaveAttribute(
			"name",
			"description",
		);
	});

	it("accepts id attribute", () => {
		render(<Textarea data-testid="textarea" id="my-textarea" />);
		expect(screen.getByTestId("textarea")).toHaveAttribute("id", "my-textarea");
	});

	it("accepts readonly prop", () => {
		render(<Textarea data-testid="textarea" readOnly />);
		expect(screen.getByTestId("textarea")).toHaveAttribute("readonly");
	});

	it("accepts required prop", () => {
		render(<Textarea data-testid="textarea" required />);
		expect(screen.getByTestId("textarea")).toHaveAttribute("required");
	});

	it("handles multiple lines of text", async () => {
		const user = userEvent.setup();
		render(<Textarea data-testid="textarea" />);
		const textarea = screen.getByTestId("textarea") as HTMLTextAreaElement;
		await user.type(textarea, "Line 1\nLine 2\nLine 3");
		expect(textarea.value).toBe("Line 1\nLine 2\nLine 3");
	});
});
