import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SearchInput from "./SearchInput";

describe("SearchInput", () => {
	it("renders a search input", () => {
		render(<SearchInput />);
		expect(screen.getByRole("searchbox")).toBeInTheDocument();
	});

	it("renders submit button with accessible label", () => {
		render(<SearchInput />);
		expect(
			screen.getByRole("button", { name: "Submit search" }),
		).toBeInTheDocument();
	});

	it("has correct placeholder text", () => {
		render(<SearchInput />);
		expect(
			screen.getByPlaceholderText("Search for anything..."),
		).toBeInTheDocument();
	});

	it("renders search icon with presentation role", () => {
		const { container } = render(<SearchInput />);
		const searchIcon = container.querySelector("svg");
		expect(searchIcon).toBeInTheDocument();
	});

	it("renders button with type submit", () => {
		const { container } = render(<SearchInput />);
		const button = container.querySelector('button[type="submit"]');
		expect(button).toBeInTheDocument();
	});
});
