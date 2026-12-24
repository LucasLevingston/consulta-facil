import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
	NativeSelect,
	NativeSelectOption,
	NativeSelectOptGroup,
} from "./native-select";

describe("NativeSelect", () => {
	it("renders a select element", () => {
		render(
			<NativeSelect>
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const select = screen.getByRole("combobox");
		expect(select).toBeInTheDocument();
	});

	it("applies default size class", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const wrapper = container.querySelector(
			'[data-slot="native-select-wrapper"]',
		);
		expect(wrapper).toHaveAttribute("data-size", "default");
	});

	it("applies sm size when specified", () => {
		const { container } = render(
			<NativeSelect size="sm">
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const wrapper = container.querySelector(
			'[data-slot="native-select-wrapper"]',
		);
		expect(wrapper).toHaveAttribute("data-size", "sm");
	});

	it("renders with data-slot attribute", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const select = container.querySelector('[data-slot="native-select"]');
		expect(select).toBeInTheDocument();
	});

	it("renders options inside select", () => {
		render(
			<NativeSelect>
				<NativeSelectOption value="opt1">Option 1</NativeSelectOption>
				<NativeSelectOption value="opt2">Option 2</NativeSelectOption>
			</NativeSelect>,
		);

		expect(screen.getByText("Option 1")).toBeInTheDocument();
		expect(screen.getByText("Option 2")).toBeInTheDocument();
	});

	it("renders option groups", () => {
		render(
			<NativeSelect>
				<NativeSelectOptGroup label="Group 1">
					<NativeSelectOption value="opt1">Option 1</NativeSelectOption>
				</NativeSelectOptGroup>
			</NativeSelect>,
		);

		const optgroup = screen.getByRole("group");
		expect(optgroup).toBeInTheDocument();
		expect(optgroup).toHaveAttribute("label", "Group 1");
	});

	it("renders dropdown icon", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const icon = container.querySelector('[data-slot="native-select-icon"]');
		expect(icon).toBeInTheDocument();
	});

	it("sets icon aria-hidden to true", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const icon = container.querySelector('[data-slot="native-select-icon"]');
		expect(icon).toHaveAttribute("aria-hidden", "true");
	});

	it("applies custom className to wrapper", () => {
		const { container } = render(
			<NativeSelect className="custom-class">
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const wrapper = container.querySelector(
			'[data-slot="native-select-wrapper"]',
		);
		expect(wrapper).toHaveClass("custom-class");
	});

	it("supports native select attributes", () => {
		render(
			<NativeSelect disabled>
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const select = screen.getByRole("combobox");
		expect(select).toBeDisabled();
	});

	it("renders multiple options with correct values", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="val1">Text 1</NativeSelectOption>
				<NativeSelectOption value="val2">Text 2</NativeSelectOption>
				<NativeSelectOption value="val3">Text 3</NativeSelectOption>
			</NativeSelect>,
		);

		const options = container.querySelectorAll(
			'[data-slot="native-select-option"]',
		);
		expect(options).toHaveLength(3);
		expect(options[0]).toHaveAttribute("value", "val1");
		expect(options[1]).toHaveAttribute("value", "val2");
		expect(options[2]).toHaveAttribute("value", "val3");
	});

	it("renders select with appearance-none class", () => {
		const { container } = render(
			<NativeSelect>
				<NativeSelectOption value="option1">Option 1</NativeSelectOption>
			</NativeSelect>,
		);

		const select = container.querySelector('[data-slot="native-select"]');
		expect(select).toHaveClass("appearance-none");
	});
});

describe("NativeSelectOption", () => {
	it("renders option with correct value", () => {
		render(
			<select>
				<NativeSelectOption value="test-val">Test</NativeSelectOption>
			</select>,
		);

		const option = screen.getByRole("option", { name: /test/i });
		expect(option).toHaveAttribute("value", "test-val");
	});

	it("applies custom className", () => {
		const { container } = render(
			<select>
				<NativeSelectOption className="custom" value="val">
					Option
				</NativeSelectOption>
			</select>,
		);

		const option = container.querySelector(
			'[data-slot="native-select-option"]',
		);
		expect(option).toHaveClass("custom");
	});
});

describe("NativeSelectOptGroup", () => {
	it("renders optgroup with label", () => {
		render(
			<select>
				<NativeSelectOptGroup label="Group A">
					<NativeSelectOption value="opt1">Option 1</NativeSelectOption>
				</NativeSelectOptGroup>
			</select>,
		);

		const optgroup = screen.getByRole("group");
		expect(optgroup).toHaveAttribute("label", "Group A");
	});

	it("contains options inside optgroup", () => {
		render(
			<select>
				<NativeSelectOptGroup label="Group">
					<NativeSelectOption value="opt1">Opt 1</NativeSelectOption>
					<NativeSelectOption value="opt2">Opt 2</NativeSelectOption>
				</NativeSelectOptGroup>
			</select>,
		);

		const optgroup = screen.getByRole("group");
		expect(optgroup.querySelectorAll("option")).toHaveLength(2);
	});

	it("applies custom className to optgroup", () => {
		const { container } = render(
			<select>
				<NativeSelectOptGroup label="Group" className="custom-group">
					<NativeSelectOption value="opt1">Option</NativeSelectOption>
				</NativeSelectOptGroup>
			</select>,
		);

		const optgroup = container.querySelector(
			'[data-slot="native-select-optgroup"]',
		);
		expect(optgroup).toHaveClass("custom-group");
	});
});
