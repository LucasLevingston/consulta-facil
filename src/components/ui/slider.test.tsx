import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Slider } from "./slider";

describe("Slider", () => {
	it("renders Slider with data-slot attribute", () => {
		const { container } = render(<Slider />);
		const slider = container.querySelector('[data-slot="slider"]');
		expect(slider).toBeInTheDocument();
	});

	it("renders slider track", () => {
		const { container } = render(<Slider />);
		const track = container.querySelector('[data-slot="slider-track"]');
		expect(track).toBeInTheDocument();
	});

	it("renders slider range", () => {
		const { container } = render(<Slider />);
		const range = container.querySelector('[data-slot="slider-range"]');
		expect(range).toBeInTheDocument();
	});

	it("renders single thumb by default", () => {
		const { container } = render(<Slider defaultValue={[50]} />);
		const thumbs = container.querySelectorAll('[data-slot="slider-thumb"]');
		expect(thumbs.length).toBeGreaterThan(0);
	});

	it("renders multiple thumbs for range values", () => {
		const { container } = render(<Slider value={[20, 80]} />);
		const thumbs = container.querySelectorAll('[data-slot="slider-thumb"]');
		expect(thumbs.length).toBe(2);
	});

	it("renders Slider with flex layout", () => {
		const { container } = render(<Slider />);
		const slider = container.querySelector('[data-slot="slider"]');
		expect(slider).toHaveClass("flex");
	});

	it("renders Slider with touch support", () => {
		const { container } = render(<Slider />);
		const slider = container.querySelector('[data-slot="slider"]');
		expect(slider).toHaveClass("touch-none");
	});

	it("applies custom className", () => {
		const { container } = render(<Slider className="my-custom-slider" />);
		const slider = container.querySelector('[data-slot="slider"]');
		expect(slider).toHaveClass("my-custom-slider");
	});

	it("renders disabled slider", () => {
		const { container } = render(<Slider disabled />);
		const slider = container.querySelector('[data-slot="slider"]');
		expect(slider).toHaveAttribute("data-disabled");
	});

	it("renders Slider components when value provided", () => {
		const { container } = render(<Slider value={[25]} />);
		const slider = container.querySelector('[data-slot="slider"]');
		const track = slider?.querySelector('[data-slot="slider-track"]');
		const range = track?.querySelector('[data-slot="slider-range"]');
		const thumbs = slider?.querySelectorAll('[data-slot="slider-thumb"]');

		expect(slider).toBeInTheDocument();
		expect(track).toBeInTheDocument();
		expect(range).toBeInTheDocument();
		expect(thumbs?.length).toBeGreaterThan(0);
	});

	it("renders all slider parts together correctly", () => {
		const { container } = render(<Slider value={[33, 66]} />);
		const slot = container.querySelector('[data-slot="slider"]');
		const track = slot?.querySelector('[data-slot="slider-track"]');
		const range = track?.querySelector('[data-slot="slider-range"]');
		const thumbs = slot?.querySelectorAll('[data-slot="slider-thumb"]');

		expect(slot).toBeInTheDocument();
		expect(track).toBeInTheDocument();
		expect(range).toBeInTheDocument();
		expect(thumbs?.length).toBe(2);
	});

	it("renders Slider with keyboard interactivity attributes", () => {
		const { container } = render(<Slider />);
		const slider = container.querySelector('[data-slot="slider"]');
		expect(slider).toHaveClass("select-none");
	});
});
