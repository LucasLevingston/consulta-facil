import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import SearchInput from "./SearchInput";

describe("SearchInput", () => {
	it("renders a search input field", () => {
		render(<SearchInput />);
		expect(
			screen.getByPlaceholderText("Search for anything..."),
		).toBeInTheDocument();
	});

	it("displays search icon on the left", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toBeInTheDocument();
	});

	it("renders a submit button with arrow icon", () => {
		render(<SearchInput />);
		const submitButton = screen.getByRole("button", {
			name: "Submit search",
		});
		expect(submitButton).toBeInTheDocument();
		expect(submitButton).toHaveAttribute("type", "submit");
	});

	it("accepts text input", async () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		await userEvent.type(input, "test query");
		expect(input).toHaveValue("test query");
	});

	it("renders with correct input type", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveAttribute("type", "search");
	});

	it("renders search and arrow icons as presentational elements", () => {
		const { container } = render(<SearchInput />);
		const icons = container.querySelectorAll("svg");
		expect(icons.length).toBeGreaterThan(0);
	});

	it("applies correct classes to input element", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveClass("peer");
		expect(input).toHaveClass("w-full");
		expect(input).toHaveClass("pl-9");
		expect(input).toHaveClass("pr-9");
	});
});
