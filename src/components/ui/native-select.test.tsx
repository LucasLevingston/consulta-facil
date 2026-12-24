import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import {
	NativeSelect,
	NativeSelectOption,
	NativeSelectOptGroup,
} from "./native-select";

vi.mock("@remixicon/react", () => ({
	RiArrowDownSLine: (props: {
		className?: string;
		"aria-hidden"?: string;
		"data-slot"?: string;
	}) => (
		// biome-ignore lint/performance/noImgElement: mock
		<img src="arrow" alt="" {...props} />
	),
}));

describe("NativeSelect", () => {
	it("should render wrapper div with native-select-wrapper slot", () => {
		const { container } = render(<NativeSelect data-testid="select" />);
		const wrapper = container.querySelector(
			"[data-slot='native-select-wrapper']",
		);
		expect(wrapper).toBeInTheDocument();
	});

	it("should render select element with native-select slot", () => {
		const { container } = render(<NativeSelect data-testid="select" />);
		const select = container.querySelector("select[data-slot='native-select']");
		expect(select).toBeInTheDocument();
	});

	it("should render dropdown icon", () => {
		const { container } = render(<NativeSelect />);
		const icon = container.querySelector("[data-slot='native-select-icon']");
		expect(icon).toBeInTheDocument();
	});

	it("should render with default size", () => {
		const { container } = render(<NativeSelect />);
		const wrapper = container.querySelector(
			"[data-slot='native-select-wrapper']",
		);
		expect(wrapper).toHaveAttribute("data-size", "default");
	});

	it("should render with sm size", () => {
		const { container } = render(<NativeSelect size="sm" />);
		const wrapper = container.querySelector(
			"[data-slot='native-select-wrapper']",
		);
		expect(wrapper).toHaveAttribute("data-size", "sm");
	});

	it("should apply custom className to wrapper", () => {
		const { container } = render(<NativeSelect className="custom-class" />);
		const wrapper = container.querySelector(
			"[data-slot='native-select-wrapper']",
		);
		expect(wrapper).toHaveClass("custom-class");
	});

	it("should forward select props", () => {
		const { container } = render(
			<NativeSelect id="select-id" data-testid="select-test" />,
		);
		const select = container.querySelector("select");
		expect(select).toHaveAttribute("id", "select-id");
	});

	it("should render select with options", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="opt1">Option 1</NativeSelectOption>
				<NativeSelectOption value="opt2">Option 2</NativeSelectOption>
			</NativeSelect>,
		);
		expect(screen.getByText("Option 1")).toBeInTheDocument();
		expect(screen.getByText("Option 2")).toBeInTheDocument();
	});

	it("should handle disabled state", () => {
		const { container } = render(<NativeSelect disabled />);
		const select = container.querySelector("select");
		expect(select).toBeDisabled();
	});

	it("should apply opacity-50 when select is disabled", () => {
		const { container } = render(<NativeSelect disabled />);
		const wrapper = container.querySelector(
			"[data-slot='native-select-wrapper']",
		);
		expect(wrapper).toHaveClass("has-[select:disabled]:opacity-50");
	});

	it("should handle aria-invalid", () => {
		const { container } = render(<NativeSelect aria-invalid="true" />);
		const select = container.querySelector("select");
		expect(select).toHaveAttribute("aria-invalid", "true");
	});

	it("should render icon with aria-hidden", () => {
		const { container } = render(<NativeSelect />);
		const icon = container.querySelector("[data-slot='native-select-icon']");
		expect(icon).toHaveAttribute("aria-hidden", "true");
	});

	it("should render with w-fit class", () => {
		const { container } = render(<NativeSelect />);
		const wrapper = container.querySelector(
			"[data-slot='native-select-wrapper']",
		);
		expect(wrapper).toHaveClass("w-fit");
	});

	it("should render icon with size-4 class", () => {
		const { container } = render(<NativeSelect />);
		const icon = container.querySelector("[data-slot='native-select-icon']");
		expect(icon).toHaveClass("size-4");
	});

	it("should handle multiple selections when multiple prop", () => {
		const { container } = render(
			<NativeSelect multiple>
				<NativeSelectOption value="opt1">Option 1</NativeSelectOption>
				<NativeSelectOption value="opt2">Option 2</NativeSelectOption>
			</NativeSelect>,
		);
		const select = container.querySelector("select");
		expect(select).toHaveAttribute("multiple");
	});

	it("should handle name attribute", () => {
		const { container } = render(<NativeSelect name="test-select" />);
		const select = container.querySelector("select");
		expect(select).toHaveAttribute("name", "test-select");
	});
});

describe("NativeSelectOption", () => {
	it("should render as option element", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="test">Test</NativeSelectOption>
			</NativeSelect>,
		);
		const option = container.querySelector("option");
		expect(option).toBeInTheDocument();
	});

	it("should have native-select-option data-slot", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="test">Test</NativeSelectOption>
			</NativeSelect>,
		);
		const option = container.querySelector(
			"[data-slot='native-select-option']",
		);
		expect(option).toBeInTheDocument();
	});

	it("should render with correct value", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="opt-value">Test</NativeSelectOption>
			</NativeSelect>,
		);
		const option = container.querySelector("option");
		expect(option).toHaveAttribute("value", "opt-value");
	});

	it("should display text content", () => {
		render(
			<NativeSelect>
				<NativeSelectOption value="test">Option Text</NativeSelectOption>
			</NativeSelect>,
		);
		expect(screen.getByText("Option Text")).toBeInTheDocument();
	});

	it("should apply custom className", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="test" className="custom">
					Test
				</NativeSelectOption>
			</NativeSelect>,
		);
		const option = container.querySelector("option");
		expect(option).toHaveClass("custom");
	});

	it("should handle disabled option", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="test" disabled>
					Disabled
				</NativeSelectOption>
			</NativeSelect>,
		);
		const option = container.querySelector("option");
		expect(option).toBeDisabled();
	});

	it("should handle selected attribute", () => {
		const { container } = render(
			<NativeSelect defaultValue="test">
				<NativeSelectOption value="test">Selected</NativeSelectOption>
			</NativeSelect>,
		);
		const option = container.querySelector("option") as HTMLOptionElement;
		expect(option.selected).toBe(true);
	});
});

describe("NativeSelectOptGroup", () => {
	it("should render as optgroup element", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOptGroup label="Group">
					<NativeSelectOption value="test">Test</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);
		const optgroup = container.querySelector("optgroup");
		expect(optgroup).toBeInTheDocument();
	});

	it("should have native-select-optgroup data-slot", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOptGroup label="Group">
					<NativeSelectOption value="test">Test</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);
		const optgroup = container.querySelector(
			"[data-slot='native-select-optgroup']",
		);
		expect(optgroup).toBeInTheDocument();
	});

	it("should render with label", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOptGroup label="Group Label">
					<NativeSelectOption value="test">Test</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);
		const optgroup = container.querySelector("optgroup");
		expect(optgroup).toHaveAttribute("label", "Group Label");
	});

	it("should contain options inside optgroup", () => {
		render(
			<NativeSelect>
				<NativeSelectOptGroup label="Fruits">
					<NativeSelectOption value="apple">Apple</NativeSelectOption>
					<NativeSelectOption value="banana">Banana</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);
		expect(screen.getByText("Apple")).toBeInTheDocument();
		expect(screen.getByText("Banana")).toBeInTheDocument();
	});

	it("should apply custom className", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOptGroup label="Group" className="custom">
					<NativeSelectOption value="test">Test</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);
		const optgroup = container.querySelector("optgroup");
		expect(optgroup).toHaveClass("custom");
	});

	it("should handle disabled optgroup", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOptGroup label="Group" disabled>
					<NativeSelectOption value="test">Test</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);
		const optgroup = container.querySelector("optgroup");
		expect(optgroup).toBeDisabled();
	});

	it("should render multiple optgroups", () => {
		render(
			<NativeSelect>
				<NativeSelectOptGroup label="Fruits">
					<NativeSelectOption value="apple">Apple</NativeSelectOption>
				</NativeSelectOptGroup>
				<NativeSelectOptGroup label="Vegetables">
					<NativeSelectOption value="carrot">Carrot</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);
		expect(screen.getByText("Apple")).toBeInTheDocument();
		expect(screen.getByText("Carrot")).toBeInTheDocument();
	});
});
