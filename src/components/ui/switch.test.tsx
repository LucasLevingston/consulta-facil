import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Switch } from "./switch";

describe("Switch", () => {
	it("renders Switch with data-slot attribute", () => {
		const { container } = render(<Switch />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toBeInTheDocument();
	});

	it("renders switch with accessible role", () => {
		const { container } = render(<Switch />);
		const switchElement = container.querySelector('[role="switch"]');
		expect(switchElement).toBeInTheDocument();
	});

	it("renders Switch thumb", () => {
		const { container } = render(<Switch />);
		const thumb = container.querySelector('[data-slot="switch-thumb"]');
		expect(thumb).toBeInTheDocument();
	});

	it("renders Switch with default size", () => {
		const { container } = render(<Switch />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveAttribute("data-size", "default");
	});

	it("renders Switch with small size", () => {
		const { container } = render(<Switch size="sm" />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveAttribute("data-size", "sm");
	});

	it("renders Switch as unchecked by default", () => {
		render(<Switch />);
		const switchElement = document.querySelector('[role="switch"]');
		expect(switchElement).toHaveAttribute("aria-checked", "false");
	});

	it("renders Switch as checked when defaultChecked is true", () => {
		render(<Switch defaultChecked />);
		const switchElement = document.querySelector('[role="switch"]');
		expect(switchElement).toHaveAttribute("aria-checked", "true");
	});

	it("renders Switch as checked when checked prop is true", () => {
		render(<Switch checked />);
		const switchElement = document.querySelector('[role="switch"]');
		expect(switchElement).toHaveAttribute("aria-checked", "true");
	});

	it("applies custom className", () => {
		const { container } = render(<Switch className="my-custom-switch" />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveClass("my-custom-switch");
	});

	it("renders disabled Switch", () => {
		const { container } = render(<Switch disabled />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveAttribute("data-disabled");
	});

	it("accepts aria-invalid attribute", () => {
		const { container } = render(<Switch aria-invalid />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveAttribute("aria-invalid");
	});

	it("accepts aria-label attribute", () => {
		const { container } = render(<Switch aria-label="Dark mode toggle" />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveAttribute("aria-label", "Dark mode toggle");
	});

	it("accepts aria-labelledby attribute", () => {
		render(
			<>
				<div id="switch-label">Toggle Feature</div>
				<Switch aria-labelledby="switch-label" />
			</>,
		);
		const switchElement = document.querySelector('[role="switch"]');
		expect(switchElement).toHaveAttribute("aria-labelledby", "switch-label");
	});

	it("renders Switch with both sizes correctly", () => {
		const { container: containerDefault } = render(<Switch size="default" />);
		const { container: containerSm } = render(<Switch size="sm" />);

		const defaultSwitch = containerDefault.querySelector(
			'[data-size="default"]',
		);
		const smSwitch = containerSm.querySelector('[data-size="sm"]');

		expect(defaultSwitch).toBeInTheDocument();
		expect(smSwitch).toBeInTheDocument();
	});

	it("accepts id attribute", () => {
		const { container } = render(<Switch id="my-switch" />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveAttribute("id", "my-switch");
	});

	it("renders Switch with default unchecked state", () => {
		const { container } = render(<Switch />);
		const switchElement = container.querySelector('[data-slot="switch"]');
		expect(switchElement).toHaveAttribute("data-state", "unchecked");
	});
});
