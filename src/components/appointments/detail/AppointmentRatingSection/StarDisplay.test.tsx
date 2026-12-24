import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
	Star: ({ className }: { className?: string }) => (
		<div data-testid="star" data-class={className} />
	),
}));

import { StarDisplay } from "./StarDisplay";

describe("StarDisplay", () => {
	it("renders 5 stars for rating of 5", () => {
		render(<StarDisplay rating={5} />);

		const stars = screen.getAllByTestId("star");
		expect(stars).toHaveLength(5);
	});

	it("highlights filled stars based on rating", () => {
		render(<StarDisplay rating={3} />);

		const stars = screen.getAllByTestId("star");
		expect(stars[0].getAttribute("data-class")).toContain("fill-amber-400");
		expect(stars[1].getAttribute("data-class")).toContain("fill-amber-400");
		expect(stars[2].getAttribute("data-class")).toContain("fill-amber-400");
		expect(stars[3].getAttribute("data-class")).toContain(
			"text-muted-foreground/30",
		);
		expect(stars[4].getAttribute("data-class")).toContain(
			"text-muted-foreground/30",
		);
	});

	it("renders all empty stars for rating of 0", () => {
		render(<StarDisplay rating={0} />);

		const stars = screen.getAllByTestId("star");
		stars.forEach((star) => {
			expect(star.getAttribute("data-class")).toContain(
				"text-muted-foreground/30",
			);
		});
	});

	it("renders all filled stars for rating of 5", () => {
		render(<StarDisplay rating={5} />);

		const stars = screen.getAllByTestId("star");
		stars.forEach((star) => {
			expect(star.getAttribute("data-class")).toContain("fill-amber-400");
		});
	});

	it("renders correctly for rating of 1", () => {
		render(<StarDisplay rating={1} />);

		const stars = screen.getAllByTestId("star");
		expect(stars[0].getAttribute("data-class")).toContain("fill-amber-400");
		expect(stars[1].getAttribute("data-class")).toContain(
			"text-muted-foreground/30",
		);
		expect(stars[2].getAttribute("data-class")).toContain(
			"text-muted-foreground/30",
		);
		expect(stars[3].getAttribute("data-class")).toContain(
			"text-muted-foreground/30",
		);
		expect(stars[4].getAttribute("data-class")).toContain(
			"text-muted-foreground/30",
		);
	});
});
