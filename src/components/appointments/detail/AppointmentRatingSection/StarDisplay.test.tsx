import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StarDisplay } from "./StarDisplay";

describe("StarDisplay", () => {
	it("renders 5 stars", () => {
		const { container } = render(<StarDisplay rating={3} />);

		const stars = container.querySelectorAll("svg");
		expect(stars).toHaveLength(5);
	});

	it("highlights filled stars based on rating", () => {
		const { container } = render(<StarDisplay rating={3} />);

		const starDivs = container.querySelectorAll("svg");
		expect(starDivs).toHaveLength(5);

		// Check that first 3 stars have amber color
		for (let i = 0; i < 3; i++) {
			expect(starDivs[i].classList.toString()).toContain("fill-amber-400");
		}

		// Check that last 2 stars are muted
		for (let i = 3; i < 5; i++) {
			expect(starDivs[i].classList.toString()).toContain(
				"text-muted-foreground/30",
			);
		}
	});

	it("displays zero stars when rating is 0", () => {
		const { container } = render(<StarDisplay rating={0} />);

		const starDivs = container.querySelectorAll("svg");
		expect(starDivs).toHaveLength(5);

		// All stars should be muted
		starDivs.forEach((star) => {
			expect(star.classList.toString()).toContain("text-muted-foreground/30");
		});
	});

	it("displays all filled stars when rating is 5", () => {
		const { container } = render(<StarDisplay rating={5} />);

		const starDivs = container.querySelectorAll("svg");
		expect(starDivs).toHaveLength(5);

		// All stars should be filled
		starDivs.forEach((star) => {
			expect(star.classList.toString()).toContain("fill-amber-400");
		});
	});

	it("displays partial rating correctly", () => {
		const { container } = render(<StarDisplay rating={2} />);

		const starDivs = container.querySelectorAll("svg");

		// Check that first 2 stars are filled
		for (let i = 0; i < 2; i++) {
			expect(starDivs[i].classList.toString()).toContain("fill-amber-400");
		}

		// Check that last 3 stars are muted
		for (let i = 2; i < 5; i++) {
			expect(starDivs[i].classList.toString()).toContain(
				"text-muted-foreground/30",
			);
		}
	});
});
