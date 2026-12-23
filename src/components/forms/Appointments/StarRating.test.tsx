import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { StarRating } from "./StarRating";

function makeProps(overrides = {}) {
	return {
		active: 0,
		onStarClick: vi.fn(),
		onStarHover: vi.fn(),
		onMouseLeave: vi.fn(),
		...overrides,
	};
}

describe("StarRating", () => {
	it("renders 5 star buttons", () => {
		render(<StarRating {...makeProps()} />);
		expect(screen.getAllByRole("button")).toHaveLength(5);
	});

	it("renders aria-label for each star", () => {
		render(<StarRating {...makeProps()} />);
		expect(
			screen.getByRole("button", { name: "1 estrela" }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("button", { name: "5 estrelas" }),
		).toBeInTheDocument();
	});

	it("calls onStarClick with correct star number", async () => {
		const onStarClick = vi.fn();
		render(<StarRating {...makeProps({ onStarClick })} />);
		await userEvent.click(screen.getByRole("button", { name: "3 estrelas" }));
		expect(onStarClick).toHaveBeenCalledWith(3);
	});

	it("shows label text when active > 0", () => {
		render(<StarRating {...makeProps({ active: 4 })} />);
		const label = screen.getByText(/.+/);
		expect(label).toBeInTheDocument();
	});
});
