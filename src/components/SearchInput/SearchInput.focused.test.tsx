import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import SearchInput from "./SearchInput";

describe("SearchInput Component", () => {
	it("renders search input field", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toBeInTheDocument();
	});

	it("renders input with correct type", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		expect(input.type).toBe("search");
	});

	it("renders with search and arrow icon elements", () => {
		const { container } = render(<SearchInput />);
		const icons = container.querySelectorAll("svg");
		expect(icons.length).toBeGreaterThanOrEqual(2);
	});

	it("renders submit button", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", { name: "Submit search" });
		expect(button).toBeInTheDocument();
	});

	it("renders button with correct type", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", {
			name: "Submit search",
		}) as HTMLButtonElement;
		expect(button.type).toBe("submit");
	});

	it("accepts user input in search field", async () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		await userEvent.type(input, "test search");
		expect(input.value).toBe("test search");
	});

	it("renders with container div wrapper", () => {
		const { container } = render(<SearchInput />);
		expect(container.querySelector(".w-full")).toBeInTheDocument();
	});

	it("renders input with padding classes for icons", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveClass("pl-9");
		expect(input).toHaveClass("pr-9");
	});

	it("renders SVG icons within the component", () => {
		const { container } = render(<SearchInput />);
		const svgs = container.querySelectorAll("svg");
		expect(svgs.length).toBeGreaterThan(0);
	});

	it("renders button with correct styling", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", { name: "Submit search" });
		expect(button).toHaveClass("flex");
		expect(button).toHaveClass("items-center");
		expect(button).toHaveClass("justify-center");
	});

	it("displays input with correct width class", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveClass("w-full");
	});

	it("renders button with aria-label for accessibility", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", { name: "Submit search" });
		expect(button).toHaveAttribute("aria-label", "Submit search");
	});

	it("applies flex layout to container", () => {
		const { container } = render(<SearchInput />);
		const wrapper = container.querySelector(".w-full");
		expect(wrapper?.className).toContain("space-y-2");
	});

	it("renders with rounded corners on button", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", { name: "Submit search" });
		expect(button).toHaveClass("rounded-r-lg");
	});

	it("displays input field within relative container", () => {
		const { container } = render(<SearchInput />);
		expect(container.querySelector(".relative")).toBeInTheDocument();
	});

	it("accepts and displays typed search text", async () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		await userEvent.type(input, "medical professional");
		expect(input.value).toBe("medical professional");
	});
});
