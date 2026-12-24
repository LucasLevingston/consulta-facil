import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/input", () => ({
	Input: ({ className, ...props }: Record<string, unknown>) => (
		<input
			className={className as string}
			{...(props as Record<string, unknown>)}
		/>
	),
}));

import SearchInput from "./SearchInput";

describe("SearchInput", () => {
	it("renders search input field", () => {
		render(<SearchInput />);
		expect(
			screen.getByPlaceholderText(/search for anything/i),
		).toBeInTheDocument();
	});

	it("renders search input with correct type", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(/search for anything/i);
		expect(input).toHaveAttribute("type", "search");
	});

	it("renders search icon", () => {
		render(<SearchInput />);
		const container =
			screen.getByPlaceholderText(/search for anything/i).parentElement;
		const svgs = container?.querySelectorAll("svg");
		expect(svgs?.length).toBeGreaterThanOrEqual(1);
	});

	it("renders submit button with arrow icon", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", { name: /submit search/i });
		expect(button).toBeInTheDocument();
		expect(button).toHaveAttribute("type", "submit");
	});

	it("applies correct styling to input", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(/search for anything/i);
		expect(input).toHaveClass("peer");
		expect(input).toHaveClass("w-full");
		expect(input).toHaveClass("pl-9");
		expect(input).toHaveClass("pr-9");
	});

	it("renders button with correct styling", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", { name: /submit search/i });
		expect(button).toHaveClass("rounded-r-lg");
	});

	it("renders container with space-y-2", () => {
		render(<SearchInput />);
		const container =
			screen.getByPlaceholderText(/search for anything/i).parentElement
				?.parentElement;
		expect(container).toHaveClass("space-y-2");
	});

	it("button is not disabled by default", () => {
		render(<SearchInput />);
		const button = screen.getByRole("button", { name: /submit search/i });
		expect(button).not.toBeDisabled();
	});

	it("renders proper aria-label for button", () => {
		render(<SearchInput />);
		expect(
			screen.getByRole("button", { name: /submit search/i }),
		).toBeInTheDocument();
	});

	it("input field accepts user input", async () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(/search for anything/i);
		await userEvent.type(input, "test query");
		expect(input).toHaveValue("test query");
	});

	it("renders without crashing", () => {
		const { container } = render(<SearchInput />);
		expect(container).toBeInTheDocument();
	});
});
