import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SearchInput from "./SearchInput";

vi.mock("@/components/ui/input", () => ({
	Input: ({
		className,
		placeholder,
		type,
		...rest
	}: Record<string, unknown>) => (
		<input
			{...rest}
			className={className as string}
			placeholder={placeholder as string}
			type={type as string}
		/>
	),
}));

vi.mock("lucide-react", () => ({
	Search: ({ size, strokeWidth, role }: Record<string, unknown>) => (
		<span role={role as string} data-size={size} data-stroke={strokeWidth}>
			SearchIcon
		</span>
	),
	ArrowRight: ({ size, strokeWidth, role }: Record<string, unknown>) => (
		<span role={role as string} data-size={size} data-stroke={strokeWidth}>
			ArrowIcon
		</span>
	),
}));

describe("SearchInput", () => {
	it("should render the search input field", () => {
		const { container } = render(<SearchInput />);
		const input = container.querySelector("input");
		expect(input).toBeInTheDocument();
	});

	it("should render input with correct placeholder text", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText("Search for anything...");
		expect(input).toBeInTheDocument();
	});

	it("should render input with search type", () => {
		const { container } = render(<SearchInput />);
		const input = container.querySelector("input");
		expect(input).toHaveAttribute("type", "search");
	});

	it("should render search icon", () => {
		render(<SearchInput />);
		expect(screen.getByText("SearchIcon")).toBeInTheDocument();
	});

	it("should render submit button with arrow icon", () => {
		render(<SearchInput />);
		expect(screen.getByText("ArrowIcon")).toBeInTheDocument();
	});

	it("should have submit button with correct type", () => {
		render(<SearchInput />);
		const submitButton = screen.getByRole("button");
		expect(submitButton).toHaveAttribute("type", "submit");
	});

	it("should apply padding classes to input", () => {
		const { container } = render(<SearchInput />);
		const input = container.querySelector("input");
		expect(input).toHaveClass("pl-9");
		expect(input).toHaveClass("pr-9");
	});

	it("should render icon with presentation role", () => {
		render(<SearchInput />);
		const icons = screen.getAllByRole("presentation");
		expect(icons.length).toBeGreaterThan(0);
	});

	it("should have input with peer class for styling", () => {
		const { container } = render(<SearchInput />);
		const input = container.querySelector("input");
		expect(input).toHaveClass("peer");
	});

	it("should render all interactive elements", () => {
		const { container } = render(<SearchInput />);
		const input = container.querySelector("input");
		const button = screen.getByRole("button");
		expect(input).toBeInTheDocument();
		expect(button).toBeInTheDocument();
	});
});
