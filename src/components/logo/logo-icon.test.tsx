import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
	default: ({
		src,
		alt,
		...props
	}: {
		src: string;
		alt: string;
		[key: string]: unknown;
	}) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img src={src} alt={alt} {...props} />
	),
}));

import { LogoIcon } from "./logo-icon";

describe("LogoIcon", () => {
	it("renders two images for theme switching", () => {
		render(<LogoIcon />);

		const imgs = screen.getAllByAltText("Saúde Fácil");
		expect(imgs).toHaveLength(2);
	});

	it("light image has dark:hidden class", () => {
		render(<LogoIcon />);

		const imgs = screen.getAllByAltText("Saúde Fácil");
		const light = imgs.find((img) =>
			(img as HTMLImageElement).src.includes("logo-icon.svg"),
		);
		expect(light).toHaveClass("dark:hidden");
	});

	it("dark image has hidden dark:block classes", () => {
		render(<LogoIcon />);

		const imgs = screen.getAllByAltText("Saúde Fácil");
		const dark = imgs.find((img) =>
			(img as HTMLImageElement).src.includes("logo-icon-dark.svg"),
		);
		expect(dark).toHaveClass("hidden", "dark:block");
	});

	it("renders both images at 40x40 by default", () => {
		render(<LogoIcon />);

		for (const img of screen.getAllByAltText("Saúde Fácil")) {
			expect(img).toHaveAttribute("width", "40");
			expect(img).toHaveAttribute("height", "40");
		}
	});

	it("lets callers override the size", () => {
		render(<LogoIcon width={24} height={24} />);

		for (const img of screen.getAllByAltText("Saúde Fácil")) {
			expect(img).toHaveAttribute("width", "24");
		}
	});
});
