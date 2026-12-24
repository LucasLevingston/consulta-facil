import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
	default: ({
		src,
		alt,
		width,
		height,
		className,
	}: {
		src: string;
		alt: string;
		width: number;
		height: number;
		className?: string;
	}) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img
			src={src}
			alt={alt}
			width={width}
			height={height}
			className={className}
			data-testid={`image-${src}`}
		/>
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...classes: unknown[]) => {
		return (classes as string[])
			.filter((c) => typeof c === "string" && c.trim())
			.join(" ");
	},
}));

import { LogoIcon } from "./logo-icon";

describe("LogoIcon", () => {
	it("renders both light and dark logo images", () => {
		const { container } = render(<LogoIcon />);
		const images = container.querySelectorAll("img");
		expect(images.length).toBe(2);
	});

	it("renders light logo with correct src and dimensions", () => {
		const { container } = render(<LogoIcon />);
		const images = container.querySelectorAll("img");
		const lightImage = images[0];
		expect(lightImage).toHaveAttribute("src", "/assets/icons/logo-icon.svg");
		expect(lightImage).toHaveAttribute("alt", "Saúde Fácil");
		expect(lightImage).toHaveAttribute("width", "40");
		expect(lightImage).toHaveAttribute("height", "40");
	});

	it("renders dark logo with correct src and dimensions", () => {
		const { container } = render(<LogoIcon />);
		const images = container.querySelectorAll("img");
		const darkImage = images[1];
		expect(darkImage).toHaveAttribute(
			"src",
			"/assets/icons/logo-icon-dark.svg",
		);
		expect(darkImage).toHaveAttribute("alt", "Saúde Fácil");
		expect(darkImage).toHaveAttribute("width", "40");
		expect(darkImage).toHaveAttribute("height", "40");
	});

	it("applies dark:hidden class to light image", () => {
		const { container } = render(<LogoIcon />);
		const images = container.querySelectorAll("img");
		const lightImage = images[0];
		expect(lightImage.className).toContain("dark:hidden");
	});

	it("applies hidden dark:block classes to dark image", () => {
		const { container } = render(<LogoIcon />);
		const images = container.querySelectorAll("img");
		const darkImage = images[1];
		expect(darkImage.className).toContain("hidden dark:block");
	});

	it("accepts and applies custom className to both images", () => {
		const { container } = render(<LogoIcon className="custom-class" />);
		const images = container.querySelectorAll("img");
		expect(images[0].className).toContain("custom-class");
		expect(images[1].className).toContain("custom-class");
	});

	it("renders images with correct alt text", () => {
		const { container } = render(<LogoIcon />);
		const images = container.querySelectorAll("img");
		expect(images[0].alt).toBe("Saúde Fácil");
		expect(images[1].alt).toBe("Saúde Fácil");
	});

	it("renders images with consistent dimensions", () => {
		const { container } = render(<LogoIcon />);
		const images = container.querySelectorAll("img");
		expect(images[0].getAttribute("width")).toBe(
			images[1].getAttribute("width"),
		);
		expect(images[0].getAttribute("height")).toBe(
			images[1].getAttribute("height"),
		);
	});
});
