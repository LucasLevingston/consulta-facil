import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import SearchInput from "./SearchInput";

describe("SearchInput", () => {
	it("renders search input field", () => {
		render(<SearchInput />);

		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toBeInTheDocument();
		expect(input).toHaveAttribute("type", "search");
	});

	it("renders search icon", () => {
		const { container } = render(<SearchInput />);

		const svgElements = container.querySelectorAll("svg");
		expect(svgElements.length).toBeGreaterThan(0);
	});

	it("renders submit button with correct type", () => {
		render(<SearchInput />);

		const submitButton = screen.getByRole("button", {
			name: /submit search/i,
		});
		expect(submitButton).toHaveAttribute("type", "submit");
	});

	it("accepts user input in search field", async () => {
		const user = userEvent.setup();
		render(<SearchInput />);

		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		await user.type(input, "test query");

		expect(input.value).toBe("test query");
	});

	it("handles multiple character inputs", async () => {
		const user = userEvent.setup();
		render(<SearchInput />);

		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		await user.type(input, "hello world 123");

		expect(input.value).toBe("hello world 123");
	});

	it("renders container with proper layout", () => {
		const { container } = render(<SearchInput />);

		const wrapper = container.querySelector(".w-full");
		expect(wrapper).toBeInTheDocument();
	});

	it("renders input with correct classes for styling", () => {
		render(<SearchInput />);

		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveClass("peer");
		expect(input).toHaveClass("w-full");
		expect(input).toHaveClass("pl-9");
		expect(input).toHaveClass("pr-9");
	});

	it("renders button with correct accessibility label", () => {
		render(<SearchInput />);

		const button = screen.getByLabelText("Submit search");
		expect(button).toBeInTheDocument();
	});

	it("clears input when user deletes text", async () => {
		const user = userEvent.setup();
		render(<SearchInput />);

		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		await user.type(input, "test");
		expect(input.value).toBe("test");

		await user.clear(input);
		expect(input.value).toBe("");
	});

	it("handles special characters in input", async () => {
		const user = userEvent.setup();
		render(<SearchInput />);

		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		await user.type(input, "@#$%^&*()");

		expect(input.value).toBe("@#$%^&*()");
	});

	it("renders search icon with presentation role", () => {
		const { container } = render(<SearchInput />);

		const icons = container.querySelectorAll("[role='presentation']");
		expect(icons.length).toBeGreaterThan(0);
	});

	it("button remains accessible with keyboard navigation", () => {
		render(<SearchInput />);

		const button = screen.getByRole("button", {
			name: /submit search/i,
		});
		expect(button).toHaveAttribute("type", "submit");
		expect(button).toHaveClass("focus-visible:outline-none");
	});

	it("renders form-like container structure", () => {
		const { container } = render(<SearchInput />);

		const spaceDiv = container.querySelector(".space-y-2");
		expect(spaceDiv).toBeInTheDocument();
	});
});
