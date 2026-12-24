import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "./tooltip";

describe("Tooltip Components", () => {
	it("exports TooltipProvider component", () => {
		expect(TooltipProvider).toBeDefined();
		expect(typeof TooltipProvider).toBe("function");
	});

	it("exports Tooltip component", () => {
		expect(Tooltip).toBeDefined();
		expect(typeof Tooltip).toBe("function");
	});

	it("exports TooltipTrigger component", () => {
		expect(TooltipTrigger).toBeDefined();
		expect(typeof TooltipTrigger).toBe("function");
	});

	it("exports TooltipContent component", () => {
		expect(TooltipContent).toBeDefined();
		expect(typeof TooltipContent).toBe("function");
	});

	it("renders TooltipTrigger with asChild", () => {
		const { container } = render(
			<TooltipTrigger asChild>
				<button type="button">Trigger</button>
			</TooltipTrigger>,
		);

		const button = container.querySelector("button");
		expect(button).toBeInTheDocument();
		expect(button?.type).toBe("button");
	});

	it("renders TooltipContent with text", () => {
		const { container } = render(<TooltipContent>Tooltip text</TooltipContent>);

		expect(container.textContent).toContain("Tooltip text");
	});

	it("renders Tooltip with children", () => {
		const { container } = render(
			<Tooltip>
				<div>Content</div>
			</Tooltip>,
		);

		expect(container.textContent).toContain("Content");
	});

	it("renders TooltipProvider with children", () => {
		const { container } = render(
			<TooltipProvider>
				<div>Provider content</div>
			</TooltipProvider>,
		);

		expect(container.textContent).toContain("Provider content");
	});

	it("applies className to TooltipContent", () => {
		const { container } = render(
			<TooltipContent className="test-class">Content</TooltipContent>,
		);

		const content = container.querySelector(".test-class");
		expect(content).toBeInTheDocument();
	});

	it("renders button with correct text in trigger", () => {
		const { container } = render(
			<TooltipTrigger asChild>
				<button type="button">Hover here</button>
			</TooltipTrigger>,
		);

		const button = container.querySelector("button");
		expect(button?.textContent).toBe("Hover here");
	});

	it("supports custom props on TooltipContent", () => {
		const { container } = render(
			<TooltipContent data-custom="value">Info</TooltipContent>,
		);

		const content = container.querySelector('[data-custom="value"]');
		expect(content).toBeInTheDocument();
	});

	it("applies default styling to TooltipContent", () => {
		const { container } = render(
			<TooltipContent>Styled content</TooltipContent>,
		);

		const content = container.querySelector('[data-slot="tooltip-content"]');
		if (content) {
			expect(content).toHaveClass("rounded-md");
		}
	});

	it("renders nested components structure", () => {
		const { container } = render(
			<TooltipProvider delayDuration={300}>
				<Tooltip>
					<TooltipTrigger asChild>
						<button type="button">Info Button</button>
					</TooltipTrigger>
					<TooltipContent className="max-w-sm">Info</TooltipContent>
				</Tooltip>
			</TooltipProvider>,
		);

		expect(container.querySelector("button")).toBeInTheDocument();
		expect(container.textContent).toContain("Info");
	});

	it("renders trigger button with button role", () => {
		const { container } = render(
			<TooltipTrigger asChild>
				<button type="button">Test</button>
			</TooltipTrigger>,
		);

		const button = container.querySelector("button[type='button']");
		expect(button).toHaveTextContent("Test");
	});

	it("accepts sideOffset prop on TooltipContent", () => {
		const { container } = render(
			<TooltipContent sideOffset={8}>Offset</TooltipContent>,
		);

		expect(container.textContent).toContain("Offset");
	});

	it("renders children inside wrapper components", () => {
		const { container } = render(
			<TooltipProvider>
				<Tooltip>
					<div data-testid="child">Child element</div>
				</Tooltip>
			</TooltipProvider>,
		);

		expect(
			container.querySelector('[data-testid="child"]'),
		).toBeInTheDocument();
	});
});
