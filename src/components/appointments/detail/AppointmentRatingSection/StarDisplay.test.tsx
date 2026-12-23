import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StarDisplay } from "./StarDisplay";

describe("StarDisplay", () => {
	it("renders 5 star icons", () => {
		const { container } = render(<StarDisplay rating={3} />);
		const stars = container.querySelectorAll("svg");
		expect(stars).toHaveLength(5);
	});

	it("fills stars up to rating value", () => {
		const { container } = render(<StarDisplay rating={3} />);
		const filled = container.querySelectorAll(".fill-amber-400");
		expect(filled).toHaveLength(3);
	});

	it("renders 0 filled stars for rating 0", () => {
		const { container } = render(<StarDisplay rating={0} />);
		const filled = container.querySelectorAll(".fill-amber-400");
		expect(filled).toHaveLength(0);
	});

	it("fills all 5 stars for rating 5", () => {
		const { container } = render(<StarDisplay rating={5} />);
		const filled = container.querySelectorAll(".fill-amber-400");
		expect(filled).toHaveLength(5);
	});
});
