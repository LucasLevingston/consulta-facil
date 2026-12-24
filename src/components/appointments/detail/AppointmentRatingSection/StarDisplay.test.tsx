import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Star: ({ className, key }: { className?: string; key?: string | number }) => (
		<div data-testid={`star-${key}`} className={className} />
	),
}));

import { StarDisplay } from "./StarDisplay";

describe("StarDisplay", () => {
	it("renders 5 stars", () => {
		const { container } = render(<StarDisplay rating={3} />);
		const stars = container.querySelectorAll("[data-testid^='star-']");
		expect(stars.length).toBe(5);
	});

	it("fills stars up to the rating value", () => {
		const { container } = render(<StarDisplay rating={3} />);
		const stars = Array.from(
			container.querySelectorAll("[data-testid^='star-']"),
		);

		stars.forEach((star, index) => {
			if (index < 3) {
				expect(star.className).toContain("fill-amber-400");
				expect(star.className).toContain("text-amber-400");
			} else {
				expect(star.className).toContain("text-muted-foreground/30");
			}
		});
	});

	it("renders all stars filled when rating is 5", () => {
		const { container } = render(<StarDisplay rating={5} />);
		const stars = Array.from(
			container.querySelectorAll("[data-testid^='star-']"),
		);

		stars.forEach((star) => {
			expect(star.className).toContain("fill-amber-400");
			expect(star.className).toContain("text-amber-400");
		});
	});

	it("renders no filled stars when rating is 0", () => {
		const { container } = render(<StarDisplay rating={0} />);
		const stars = Array.from(
			container.querySelectorAll("[data-testid^='star-']"),
		);

		stars.forEach((star) => {
			expect(star.className).toContain("text-muted-foreground/30");
		});
	});

	it("renders correctly for different ratings", () => {
		const { rerender, container } = render(<StarDisplay rating={1} />);
		let stars = Array.from(
			container.querySelectorAll("[data-testid^='star-']"),
		);
		expect(stars[0].className).toContain("fill-amber-400");

		rerender(<StarDisplay rating={4} />);
		stars = Array.from(container.querySelectorAll("[data-testid^='star-']"));
		const filledCount = stars.filter((s) =>
			s.className.includes("fill-amber-400"),
		).length;
		expect(filledCount).toBe(4);
	});
});
