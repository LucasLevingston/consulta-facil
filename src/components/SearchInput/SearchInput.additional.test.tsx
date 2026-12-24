import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/input", () => ({
	Input: (props: unknown) => {
		// biome-ignore lint/a11y/useAltText: mock component
		// biome-ignore lint/performance/noImgElement: mock
		return <input {...(props as Record<string, unknown>)} />;
	},
}));

import SearchInput from "./SearchInput";

describe("SearchInput - Additional Coverage", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders search input component", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(/search for anything/i);
		expect(input).toBeInTheDocument();
	});

	it("renders input with search type", () => {
		render(<SearchInput />);
		const input = screen.getByPlaceholderText(/search for anything/i);
		expect(input).toHaveAttribute("type", "search");
	});

	it("renders search icon", () => {
		const { container } = render(<SearchInput />);
		const searchIcon = container.querySelector('[data-lucide="search"]');
		expect(
			searchIcon || container.querySelectorAll("svg").length,
		).toBeGreaterThan(0);
	});

	it("renders submit button with arrow icon", () => {
		render(<SearchInput />);
		const submitBtn = screen.getByLabelText(/submit search/i);
		expect(submitBtn).toBeInTheDocument();
	});

	it("renders button with submit type", () => {
		render(<SearchInput />);
		const submitBtn = screen.getByLabelText(/submit search/i);
		expect(submitBtn).toHaveAttribute("type", "submit");
	});

	it("renders accessible search icon with aria-hidden", () => {
		const { container } = render(<SearchInput />);
		const icons = container.querySelectorAll('svg[aria-hidden="true"]');
		expect(icons.length).toBeGreaterThanOrEqual(2);
	});

	it("renders container with proper spacing", () => {
		const { container } = render(<SearchInput />);
		const wrapper = container.querySelector(".space-y-2");
		expect(wrapper).toBeInTheDocument();
	});

	it("renders relative positioned search area", () => {
		const { container } = render(<SearchInput />);
		const relativeDiv = container.querySelector(".relative");
		expect(relativeDiv).toBeInTheDocument();
	});
});
