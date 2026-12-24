import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./index";

describe("Logo (index)", () => {
	it("renders a link element", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		expect(link).toBeInTheDocument();
	});

	it("links to homepage", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		expect(link).toHaveAttribute("href", "/");
	});

	it("applies flex container classes", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		expect(link?.className).toMatch(/flex/);
		expect(link?.className).toMatch(/gap-2/);
	});

	it("renders logo icon and content", () => {
		const { container } = render(<Logo />);
		const elements = container.querySelectorAll("*");
		expect(elements.length).toBeGreaterThan(2);
	});

	it("accepts logo props", () => {
		const { container } = render(<Logo size={32} />);
		const link = container.querySelector("a");
		expect(link).toBeInTheDocument();
	});

	it("renders content with proper hierarchy", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a");
		const children = link?.children;
		expect(children?.length).toBeGreaterThan(0);
	});

	it("has proper link semantics", () => {
		const { container } = render(<Logo />);
		const link = container.querySelector("a[href='/']");
		expect(link).toBeInTheDocument();
	});
});
