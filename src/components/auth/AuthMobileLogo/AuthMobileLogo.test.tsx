import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import AuthMobileLogo from "./AuthMobileLogo";

describe("AuthMobileLogo", () => {
	it("renders the logo text", () => {
		render(<AuthMobileLogo />);
		expect(screen.getByText("Saúde Fácil")).toBeInTheDocument();
	});

	it("renders a div container with flex layout", () => {
		const { container } = render(<AuthMobileLogo />);
		const divWrapper = container.firstChild as HTMLElement;
		expect(divWrapper.className).toContain("flex");
		expect(divWrapper.className).toContain("gap-2");
	});

	it("renders logo div with primary background", () => {
		const { container } = render(<AuthMobileLogo />);
		const logoDivs = container.querySelectorAll("div");
		const logoBg = Array.from(logoDivs).find((d) =>
			d.className.includes("bg-primary"),
		);
		expect(logoBg).toBeInTheDocument();
	});

	it("renders SVG icon inside logo", () => {
		const { container } = render(<AuthMobileLogo />);
		const svg = container.querySelector("svg");
		expect(svg).toBeInTheDocument();
	});

	it("applies mobile-only display class", () => {
		const { container } = render(<AuthMobileLogo />);
		const divWrapper = container.firstChild as HTMLElement;
		expect(divWrapper.className).toContain("lg:hidden");
	});
});
