import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Loading } from "./index";

describe("Loading", () => {
	it("renders a loading spinner", () => {
		const { container } = render(<Loading />);
		expect(container.querySelector("div")).toBeInTheDocument();
	});

	it("applies default animation classes", () => {
		const { container } = render(<Loading />);
		const div = container.querySelector("div");
		expect(div).toHaveClass("animate-spin");
		expect(div).toHaveClass("rounded-full");
	});

	it("applies default size classes", () => {
		const { container } = render(<Loading />);
		const div = container.querySelector("div");
		expect(div).toHaveClass("h-4", "w-4");
	});

	it("applies default border color", () => {
		const { container } = render(<Loading />);
		const div = container.querySelector("div");
		expect(div).toHaveClass("border-blue-600", "border-b-2");
	});

	it("accepts custom className prop", () => {
		const { container } = render(<Loading className="h-8 w-8" />);
		const div = container.querySelector("div");
		expect(div).toHaveClass("h-8", "w-8");
	});

	it("combines custom and default classes", () => {
		const { container } = render(<Loading className="border-red-500" />);
		const div = container.querySelector("div");
		expect(div).toHaveClass("animate-spin");
		expect(div).toHaveClass("border-red-500");
	});

	it("renders as a single div element", () => {
		const { container } = render(<Loading />);
		const divs = container.querySelectorAll("div");
		expect(divs.length).toBe(1);
	});
});
