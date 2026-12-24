import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		type,
		className: _className,
		...props
	}: Record<string, unknown>) => (
		<input placeholder={String(placeholder)} type={String(type)} {...props} />
	),
}));

vi.mock("lucide-react", () => ({
	Search: ({
		size,
		strokeWidth,
		role,
		"aria-hidden": ariaHidden,
	}: Record<string, unknown>) => (
		<div
			role={String(role)}
			aria-hidden={ariaHidden}
			data-size={size}
			data-stroke-width={strokeWidth}
		>
			Search
		</div>
	),
	ArrowRight: ({
		size,
		strokeWidth,
		role,
		"aria-hidden": ariaHidden,
	}: Record<string, unknown>) => (
		<div
			role={String(role)}
			aria-hidden={ariaHidden}
			data-size={size}
			data-stroke-width={strokeWidth}
		>
			ArrowRight
		</div>
	),
}));

import SearchInput from "./SearchInput";

describe("SearchInput", () => {
	it("renders search input component", () => {
		render(<SearchInput />);
		expect(
			screen.getByPlaceholderText("Search for anything..."),
		).toBeInTheDocument();
	});

	it("renders input element with search type", () => {
		const { container } = render(<SearchInput />);
		const input = container.querySelector('input[type="search"]');
		expect(input).toBeInTheDocument();
	});

	it("renders search icon", () => {
		render(<SearchInput />);
		expect(screen.getByText("Search")).toBeInTheDocument();
	});

	it("renders submit button with correct aria-label", () => {
		render(<SearchInput />);
		expect(
			screen.getByRole("button", { name: /Submit search/ }),
		).toBeInTheDocument();
	});

	it("renders submit button with submit type", () => {
		const { container } = render(<SearchInput />);
		const button = container.querySelector('button[type="submit"]');
		expect(button).toBeInTheDocument();
	});

	it("renders arrow icon inside submit button", () => {
		render(<SearchInput />);
		expect(screen.getByText("ArrowRight")).toBeInTheDocument();
	});

	it("applies correct placeholder text to input", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveAttribute("placeholder", "Search for anything...");
	});

	it("renders search icon with presentation role", () => {
		const { container } = render(<SearchInput />);
		const icons = container.querySelectorAll('[role="presentation"]');
		expect(icons.length).toBeGreaterThan(0);
	});

	it("renders without console errors", () => {
		const consoleErrorSpy = vi
			.spyOn(console, "error")
			.mockImplementation(() => {});
		render(<SearchInput />);
		expect(consoleErrorSpy).not.toHaveBeenCalled();
		consoleErrorSpy.mockRestore();
	});

	it("allows user to type in input", async () => {
		const user = userEvent.setup();
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		await user.type(input, "test search");
		expect(input).toHaveValue("test search");
	});
});
