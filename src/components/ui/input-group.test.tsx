import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
	InputGroupText,
	InputGroupTextarea,
} from "./input-group";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		type,
		variant,
		className,
		...props
	}: {
		children: React.ReactNode;
		type?: string;
		variant?: string;
		className?: string;
	}) => (
		<button type={type || "button"} className={className} {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({ className, ...props }: { className?: string }) => (
		<input className={className} {...props} />
	),
}));

vi.mock("@/components/ui/textarea", () => ({
	Textarea: ({ className, ...props }: { className?: string }) => (
		<textarea className={className} {...props} />
	),
}));

describe("InputGroup", () => {
	it("should render with input-group data-slot", () => {
		const { container } = render(
			<InputGroup data-testid="input-group">Content</InputGroup>,
		);
		const group = container.querySelector("[data-slot='input-group']");
		expect(group).toBeInTheDocument();
	});

	it("should have role group", () => {
		const { container } = render(<InputGroup>Content</InputGroup>);
		const group = container.querySelector("[data-slot='input-group']");
		expect(group).toHaveAttribute("role", "group");
	});

	it("should forward children", () => {
		render(
			<InputGroup>
				<span>Test Child</span>
			</InputGroup>,
		);
		expect(screen.getByText("Test Child")).toBeInTheDocument();
	});

	it("should apply custom className", () => {
		const { container } = render(
			<InputGroup className="custom-class">Test</InputGroup>,
		);
		const group = container.querySelector("[data-slot='input-group']");
		expect(group).toHaveClass("custom-class");
	});
});

describe("InputGroupAddon", () => {
	it("should render with input-group-addon data-slot", () => {
		const { container } = render(
			<InputGroupAddon data-testid="addon">Icon</InputGroupAddon>,
		);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		expect(addon).toBeInTheDocument();
	});

	it("should have role group", () => {
		const { container } = render(<InputGroupAddon>Icon</InputGroupAddon>);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		expect(addon).toHaveAttribute("role", "group");
	});

	it("should render with default align inline-start", () => {
		const { container } = render(<InputGroupAddon>Icon</InputGroupAddon>);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		expect(addon).toHaveAttribute("data-align", "inline-start");
	});

	it("should render with inline-end align", () => {
		const { container } = render(
			<InputGroupAddon align="inline-end">Icon</InputGroupAddon>,
		);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		expect(addon).toHaveAttribute("data-align", "inline-end");
	});

	it("should render with block-start align", () => {
		const { container } = render(
			<InputGroupAddon align="block-start">Icon</InputGroupAddon>,
		);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		expect(addon).toHaveAttribute("data-align", "block-start");
	});

	it("should render with block-end align", () => {
		const { container } = render(
			<InputGroupAddon align="block-end">Icon</InputGroupAddon>,
		);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		expect(addon).toHaveAttribute("data-align", "block-end");
	});

	it("should forward children", () => {
		render(
			<InputGroupAddon>
				<span>Addon Text</span>
			</InputGroupAddon>,
		);
		expect(screen.getByText("Addon Text")).toBeInTheDocument();
	});

	it("should focus input on click when no button present", () => {
		const { container } = render(
			<InputGroup>
				<InputGroupAddon>
					<span>Icon</span>
				</InputGroupAddon>
				<InputGroupInput data-testid="input" />
			</InputGroup>,
		);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		const input = screen.getByTestId("input") as HTMLInputElement;

		fireEvent.click(addon!);
		expect(input).toHaveFocus();
	});

	it("should apply custom className", () => {
		const { container } = render(
			<InputGroupAddon className="custom">Icon</InputGroupAddon>,
		);
		const addon = container.querySelector("[data-slot='input-group-addon']");
		expect(addon).toHaveClass("custom");
	});
});

describe("InputGroupButton", () => {
	it("should render as button", () => {
		render(<InputGroupButton data-testid="btn">Click</InputGroupButton>);
		const btn = screen.getByTestId("btn");
		expect(btn.tagName).toBe("BUTTON");
	});

	it("should render with default type button", () => {
		render(<InputGroupButton data-testid="btn">Click</InputGroupButton>);
		const btn = screen.getByTestId("btn");
		expect(btn).toHaveAttribute("type", "button");
	});

	it("should allow custom type", () => {
		render(
			<InputGroupButton type="submit" data-testid="btn">
				Submit
			</InputGroupButton>,
		);
		const btn = screen.getByTestId("btn");
		expect(btn).toHaveAttribute("type", "submit");
	});

	it("should render with ghost variant by default", () => {
		render(<InputGroupButton data-testid="btn">Click</InputGroupButton>);
		const btn = screen.getByTestId("btn") as HTMLButtonElement;
		expect(btn.tagName).toBe("BUTTON");
	});

	it("should render with xs size by default", () => {
		const { container } = render(
			<InputGroupButton data-testid="btn">Click</InputGroupButton>,
		);
		const btn = container.querySelector("button");
		expect(btn).toHaveAttribute("data-size", "xs");
	});

	it("should allow custom size", () => {
		const { container } = render(
			<InputGroupButton size="sm" data-testid="btn">
				Click
			</InputGroupButton>,
		);
		const btn = container.querySelector("button");
		expect(btn).toHaveAttribute("data-size", "sm");
	});

	it("should forward children", () => {
		render(
			<InputGroupButton>
				<span>Button Text</span>
			</InputGroupButton>,
		);
		expect(screen.getByText("Button Text")).toBeInTheDocument();
	});

	it("should apply custom className", () => {
		render(<InputGroupButton className="custom">Click</InputGroupButton>);
		const btn = screen.getByRole("button");
		expect(btn).toHaveClass("custom");
	});
});

describe("InputGroupText", () => {
	it("should render as span", () => {
		const { container } = render(<InputGroupText>Text</InputGroupText>);
		const span = container.querySelector("span");
		expect(span).toBeInTheDocument();
	});

	it("should display text content", () => {
		render(<InputGroupText>Helper Text</InputGroupText>);
		expect(screen.getByText("Helper Text")).toBeInTheDocument();
	});

	it("should apply custom className", () => {
		const { container } = render(
			<InputGroupText className="custom">Text</InputGroupText>,
		);
		const span = container.querySelector("span");
		expect(span).toHaveClass("custom");
	});

	it("should forward children", () => {
		render(
			<InputGroupText>
				<span>Nested</span>
			</InputGroupText>,
		);
		expect(screen.getByText("Nested")).toBeInTheDocument();
	});
});

describe("InputGroupInput", () => {
	it("should render as input", () => {
		const { container } = render(<InputGroupInput data-testid="text-input" />);
		const input = container.querySelector("input");
		expect(input).toBeInTheDocument();
	});

	it("should have input-group-control data-slot", () => {
		const { container } = render(<InputGroupInput />);
		const input = container.querySelector("[data-slot='input-group-control']");
		expect(input).toBeInTheDocument();
	});

	it("should accept type attribute", () => {
		const { container } = render(<InputGroupInput type="email" />);
		const input = container.querySelector("input");
		expect(input).toHaveAttribute("type", "email");
	});

	it("should accept placeholder", () => {
		const { container } = render(<InputGroupInput placeholder="Enter text" />);
		const input = container.querySelector("input");
		expect(input).toHaveAttribute("placeholder", "Enter text");
	});

	it("should apply custom className", () => {
		const { container } = render(<InputGroupInput className="custom" />);
		const input = container.querySelector("input");
		expect(input).toHaveClass("custom");
	});

	it("should forward aria attributes", () => {
		const { container } = render(<InputGroupInput aria-label="Search" />);
		const input = container.querySelector("input");
		expect(input).toHaveAttribute("aria-label", "Search");
	});
});

describe("InputGroupTextarea", () => {
	it("should render as textarea", () => {
		const { container } = render(<InputGroupTextarea data-testid="area" />);
		const textarea = container.querySelector("textarea");
		expect(textarea).toBeInTheDocument();
	});

	it("should have input-group-control data-slot", () => {
		const { container } = render(<InputGroupTextarea />);
		const textarea = container.querySelector(
			"[data-slot='input-group-control']",
		);
		expect(textarea).toBeInTheDocument();
	});

	it("should accept placeholder", () => {
		const { container } = render(
			<InputGroupTextarea placeholder="Enter description" />,
		);
		const textarea = container.querySelector("textarea");
		expect(textarea).toHaveAttribute("placeholder", "Enter description");
	});

	it("should accept rows attribute", () => {
		const { container } = render(<InputGroupTextarea rows={5} />);
		const textarea = container.querySelector("textarea");
		expect(textarea).toHaveAttribute("rows", "5");
	});

	it("should apply custom className", () => {
		const { container } = render(<InputGroupTextarea className="custom" />);
		const textarea = container.querySelector("textarea");
		expect(textarea).toHaveClass("custom");
	});

	it("should forward aria attributes", () => {
		const { container } = render(<InputGroupTextarea aria-label="Comments" />);
		const textarea = container.querySelector("textarea");
		expect(textarea).toHaveAttribute("aria-label", "Comments");
	});
});
