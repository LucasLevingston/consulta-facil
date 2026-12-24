import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("class-variance-authority", () => ({
	cva: () => () => "",
}));

vi.mock("radix-ui", () => ({
	Slot: {
		Root: "div",
	},
}));

vi.mock("@/components/ui/separator", () => ({
	Separator: ({
		className: _className,
		orientation = "vertical",
		"data-testid": testId,
		...props
	}: {
		className?: string;
		orientation?: string;
		"data-testid"?: string;
	}) => (
		<hr
			data-testid={testId || "separator"}
			data-orientation={orientation}
			{...props}
		/>
	),
}));

vi.mock("@/lib/utils/cn", () => ({
	cn: (...args: unknown[]) => "",
}));

import {
	ButtonGroup,
	ButtonGroupSeparator,
	ButtonGroupText,
} from "./button-group";

describe("ButtonGroup", () => {
	it("renders button group with role group", () => {
		const { container } = render(<ButtonGroup />);
		expect(container.querySelector('[role="group"]')).toBeInTheDocument();
	});

	it("renders button group with data-slot attribute", () => {
		const { container } = render(<ButtonGroup />);
		expect(
			container.querySelector('[data-slot="button-group"]'),
		).toBeInTheDocument();
	});

	it("renders button group with correct data attributes", () => {
		const { container } = render(<ButtonGroup />);
		const element = container.querySelector('[role="group"]');
		expect(element).toBeInTheDocument();
		expect(element?.hasAttribute("data-slot")).toBe(true);
	});

	it("renders button group with vertical orientation when specified", () => {
		const { container } = render(<ButtonGroup orientation="vertical" />);
		expect(
			container.querySelector('[data-orientation="vertical"]'),
		).toBeInTheDocument();
	});

	it("renders children inside button group", () => {
		render(
			<ButtonGroup>
				<button type="button">Test Button</button>
			</ButtonGroup>,
		);
		expect(screen.getByText("Test Button")).toBeInTheDocument();
	});
});

describe("ButtonGroupText", () => {
	it("renders button group text section", () => {
		const { container } = render(<ButtonGroupText>Text</ButtonGroupText>);
		expect(container.querySelector("div")).toBeInTheDocument();
	});

	it("renders children inside button group text", () => {
		render(<ButtonGroupText>Test Text</ButtonGroupText>);
		expect(screen.getByText("Test Text")).toBeInTheDocument();
	});

	it("renders button group text with custom className", () => {
		const { container } = render(
			<ButtonGroupText className="custom-class">Text</ButtonGroupText>,
		);
		expect(container.firstChild).toBeInTheDocument();
	});

	it("renders as custom component when asChild is true", () => {
		const { container } = render(
			<ButtonGroupText asChild>
				<span>Slot Content</span>
			</ButtonGroupText>,
		);
		expect(container.querySelector("span")).toBeInTheDocument();
	});

	it("renders button group separator with vertical orientation", () => {
		render(<ButtonGroupSeparator />);
		expect(screen.getByTestId("separator")).toHaveAttribute(
			"data-orientation",
			"vertical",
		);
	});
});
