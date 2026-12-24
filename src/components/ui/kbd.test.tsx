import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Kbd, KbdGroup } from "./kbd";

describe("Kbd and KbdGroup", () => {
	it("renders a kbd element with correct data-slot and text content", () => {
		const { container } = render(<Kbd>Ctrl</Kbd>);
		const kbdElement = container.querySelector('[data-slot="kbd"]');
		expect(kbdElement).toBeInTheDocument();
		expect(kbdElement?.textContent).toBe("Ctrl");
	});

	it("applies default styling classes to Kbd", () => {
		const { container } = render(<Kbd>Enter</Kbd>);
		const kbdElement = container.querySelector('[data-slot="kbd"]');
		expect(kbdElement).toHaveClass("rounded-sm");
		expect(kbdElement).toHaveClass("bg-muted");
		expect(kbdElement).toHaveClass("text-muted-foreground");
	});

	it("accepts and merges custom className with Kbd defaults", () => {
		const { container } = render(<Kbd className="custom-class">Cmd</Kbd>);
		const kbdElement = container.querySelector('[data-slot="kbd"]');
		expect(kbdElement).toHaveClass("custom-class");
		expect(kbdElement).toHaveClass("rounded-sm");
	});

	it("renders KbdGroup with flex layout and multiple children", () => {
		const { container } = render(
			<KbdGroup>
				<span>Cmd</span>
				<span>K</span>
			</KbdGroup>,
		);
		const groupElement = container.querySelector('[data-slot="kbd-group"]');
		expect(groupElement).toHaveClass("inline-flex");
		expect(groupElement).toHaveClass("gap-1");
		expect(screen.getByText("Cmd")).toBeInTheDocument();
		expect(screen.getByText("K")).toBeInTheDocument();
	});

	it("passes through additional HTML attributes to both components", () => {
		const { container: kbdContainer } = render(
			<Kbd data-custom="test">Space</Kbd>,
		);
		const kbdElement = kbdContainer.querySelector('[data-slot="kbd"]');
		expect(kbdElement).toHaveAttribute("data-custom", "test");

		const { container: groupContainer } = render(
			<KbdGroup data-test="group-id" />,
		);
		const groupElement = groupContainer.querySelector(
			'[data-slot="kbd-group"]',
		);
		expect(groupElement).toHaveAttribute("data-test", "group-id");
	});
});
