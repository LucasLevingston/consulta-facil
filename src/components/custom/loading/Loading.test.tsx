import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Loading } from "./index";

describe("Loading", () => {
	it("renders a spinner element", () => {
		const { container } = render(<Loading />);
		expect(container.firstChild).toBeInTheDocument();
	});

	it("applies custom className", () => {
		const { container } = render(<Loading className="custom-class" />);
		expect(container.firstChild).toHaveClass("custom-class");
	});

	it("has animate-spin class by default", () => {
		const { container } = render(<Loading />);
		expect(container.firstChild).toHaveClass("animate-spin");
	});
});
