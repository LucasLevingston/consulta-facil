import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/input", () => ({
	Input: ({
		className,
		placeholder,
		type,
		...props
	}: {
		className: string;
		placeholder: string;
		type: string;
	}) => (
		<input
			className={className}
			placeholder={placeholder}
			type={type}
			{...props}
		/>
	),
}));

import SearchInput from "./SearchInput";

describe("SearchInput", () => {
	it("renders search input field", () => {
		render(<SearchInput />);

		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toBeInTheDocument();
	});

	it("sets input type to search", () => {
		render(<SearchInput />);

		const input = screen.getByPlaceholderText(
			"Search for anything...",
		) as HTMLInputElement;
		expect(input.type).toBe("search");
	});

	it("renders search icon", () => {
		const { container } = render(<SearchInput />);

		const svgs = container.querySelectorAll("svg");
		expect(svgs.length).toBeGreaterThan(0);
	});

	it("renders submit button", () => {
		render(<SearchInput />);

		const button = screen.getByRole("button");
		expect(button).toBeInTheDocument();
		expect(button).toHaveAttribute("type", "submit");
	});

	it("submit button has accessible aria label", () => {
		render(<SearchInput />);

		const button = screen.getByLabelText("Submit search");
		expect(button).toBeInTheDocument();
	});

	it("renders with correct wrapper structure", () => {
		const { container } = render(<SearchInput />);

		const divWrapper = container.querySelector(".w-full");
		expect(divWrapper).toBeInTheDocument();
	});

	it("has relative positioning for icon alignment", () => {
		const { container } = render(<SearchInput />);

		const relativeDiv = container.querySelector(".relative");
		expect(relativeDiv).toBeInTheDocument();
	});

	it("displays search icon on the left", () => {
		const { container } = render(<SearchInput />);

		const leftIcon = container.querySelector(".left-0");
		expect(leftIcon).toBeInTheDocument();
	});

	it("displays submit button on the right", () => {
		const { container } = render(<SearchInput />);

		const rightButton = container.querySelector(".right-px");
		expect(rightButton).toBeInTheDocument();
	});

	it("applies correct input padding classes", () => {
		const { container } = render(<SearchInput />);

		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveClass("pl-9");
		expect(input).toHaveClass("pr-9");
	});

	it("renders two svg icons", () => {
		const { container } = render(<SearchInput />);

		const svgs = container.querySelectorAll("svg");
		expect(svgs.length).toBe(2);
	});

	it("icons have aria-hidden attribute", () => {
		const { container } = render(<SearchInput />);

		const svgs = container.querySelectorAll("svg[aria-hidden='true']");
		expect(svgs.length).toBe(2);
	});

	it("renders input with full width", () => {
		const { container } = render(<SearchInput />);

		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toHaveClass("w-full");
	});

	it("button has rounded corners on the right", () => {
		const { container } = render(<SearchInput />);

		const button = screen.getByRole("button");
		expect(button).toHaveClass("rounded-r-lg");
	});

	it("renders with flex layout for spacing", () => {
		const { container } = render(<SearchInput />);

		const spacingDiv = container.querySelector(".space-y-2");
		expect(spacingDiv).toBeInTheDocument();
	});

	it("button has correct dimensions", () => {
		const { container } = render(<SearchInput />);

		const button = screen.getByRole("button");
		expect(button).toHaveClass("h-full");
		expect(button).toHaveClass("w-9");
	});

	it("renders button within relative container", () => {
		const { container } = render(<SearchInput />);

		const relativeContainer = container.querySelector(".relative");
		const button = relativeContainer?.querySelector("button");
		expect(button).toBeInTheDocument();
	});

	it("renders entire component with space-y layout", () => {
		const { container } = render(<SearchInput />);

		const outerDiv = container.firstChild;
		expect(outerDiv).toHaveClass("w-full");
		expect(outerDiv).toHaveClass("space-y-2");
	});
});
