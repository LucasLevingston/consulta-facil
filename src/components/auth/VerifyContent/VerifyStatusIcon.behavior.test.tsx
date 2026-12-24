import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VerifyStatusIcon } from "./VerifyStatusIcon";

describe("VerifyStatusIcon - Behavior Tests", () => {
	it("should render loading spinner when isLoading is true", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={true} isSuccess={false} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toBeInTheDocument();
		expect(svg).toHaveClass("animate-spin");
	});

	it("should render success checkmark when isSuccess is true", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={true} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toBeInTheDocument();
		expect(svg).toHaveClass("text-green-500");
	});

	it("should render error X when isLoading is false and isSuccess is false", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={false} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toBeInTheDocument();
		expect(svg).toHaveClass("text-destructive");
	});

	it("should prioritize loading state over success state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={true} isSuccess={true} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveClass("animate-spin", "text-primary");
	});

	it("should render SVG with correct dimensions in loading state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={true} isSuccess={false} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveClass("w-7", "h-7");
	});

	it("should render SVG with correct dimensions in success state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={true} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveClass("w-7", "h-7");
	});

	it("should render SVG with correct dimensions in error state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={false} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveClass("w-7", "h-7");
	});

	it("should mark SVG as decorative with aria-hidden", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={true} isSuccess={false} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveAttribute("aria-hidden", "true");
	});

	it("should render with fill none and stroke in success state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={true} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveAttribute("fill", "none");
		expect(svg).toHaveAttribute("stroke", "currentColor");
	});

	it("should render with fill none and stroke in error state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={false} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveAttribute("fill", "none");
		expect(svg).toHaveAttribute("stroke", "currentColor");
	});

	it("should have correct stroke-width for success state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={true} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveAttribute("stroke-width", "2");
	});

	it("should have correct stroke-width for error state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={false} />,
		);
		const svg = container.querySelector("svg");
		expect(svg).toHaveAttribute("stroke-width", "2");
	});

	it("should contain circle element in loading spinner", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={true} isSuccess={false} />,
		);
		const circle = container.querySelector("circle");
		expect(circle).toBeInTheDocument();
		expect(circle).toHaveClass("opacity-25");
	});

	it("should contain path element in loading spinner", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={true} isSuccess={false} />,
		);
		const paths = container.querySelectorAll("path");
		expect(paths.length).toBeGreaterThan(0);
	});

	it("should render checkmark path in success state", () => {
		const { container } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={true} />,
		);
		const paths = container.querySelectorAll("path");
		expect(paths.length).toBeGreaterThan(0);
		const checkmarkPath = paths[0];
		expect(checkmarkPath).toHaveAttribute("stroke-linecap", "round");
	});

	it("should render correct viewBox for all states", () => {
		const { container: loadingContainer } = render(
			<VerifyStatusIcon isLoading={true} isSuccess={false} />,
		);
		expect(loadingContainer.querySelector("svg")).toHaveAttribute(
			"viewBox",
			"0 0 24 24",
		);

		const { container: successContainer } = render(
			<VerifyStatusIcon isLoading={false} isSuccess={true} />,
		);
		expect(successContainer.querySelector("svg")).toHaveAttribute(
			"viewBox",
			"0 0 24 24",
		);
	});
});
