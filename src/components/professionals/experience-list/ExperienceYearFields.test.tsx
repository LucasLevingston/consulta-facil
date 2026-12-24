import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: Record<string, unknown>) => <div>{children}</div>,
	FormField: ({ render: renderFn }: Record<string, unknown>) =>
		renderFn({
			field: {
				value: undefined,
				onChange: vi.fn(),
				onBlur: vi.fn(),
				ref: vi.fn(),
				name: "",
			},
		}),
	FormItem: ({ children, className }: Record<string, unknown>) => (
		<div className={String(className)}>{children}</div>
	),
	FormLabel: ({ children }: Record<string, unknown>) => <div>{children}</div>,
	FormMessage: () => null,
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({ type, placeholder, value, onChange }: Record<string, unknown>) => (
		<input
			type={String(type)}
			placeholder={String(placeholder)}
			value={String(value ?? "")}
			onChange={onChange as (e: unknown) => void}
			data-testid={`input-${placeholder}`}
		/>
	),
}));

import { ExperienceYearFields } from "./ExperienceYearFields";

// Wrapper component to provide form context
function Wrapper() {
	const { control } = useForm();
	return <ExperienceYearFields control={control} />;
}

describe("ExperienceYearFields", () => {
	it("renders both year input fields", () => {
		render(<Wrapper />);
		expect(screen.getByPlaceholderText("2015")).toBeInTheDocument();
		expect(screen.getByPlaceholderText("2020")).toBeInTheDocument();
	});

	it("renders start year label", () => {
		render(<Wrapper />);
		expect(screen.getByText("Ano início")).toBeInTheDocument();
	});

	it("renders end year label with helper text", () => {
		render(<Wrapper />);
		expect(
			screen.getByText("Ano fim (deixe vazio se atual)"),
		).toBeInTheDocument();
	});

	it("renders start year input with correct type", () => {
		render(<Wrapper />);
		const startYearInput = screen.getByPlaceholderText("2015");
		expect(startYearInput).toHaveAttribute("type", "number");
	});

	it("renders end year input with correct type", () => {
		render(<Wrapper />);
		const endYearInput = screen.getByPlaceholderText("2020");
		expect(endYearInput).toHaveAttribute("type", "number");
	});

	it("renders flex layout with gap", () => {
		const { container } = render(<Wrapper />);
		const wrapper = container.querySelector(".flex.gap-4");
		expect(wrapper).toBeInTheDocument();
	});

	it("renders each field as flex-1 for equal width", () => {
		const { container } = render(<Wrapper />);
		const formItems = container.querySelectorAll(".flex-1");
		expect(formItems.length).toBe(2);
	});

	it("start year input has correct placeholder", () => {
		render(<Wrapper />);
		expect(screen.getByPlaceholderText("2015")).toBeInTheDocument();
	});

	it("end year input has correct placeholder", () => {
		render(<Wrapper />);
		expect(screen.getByPlaceholderText("2020")).toBeInTheDocument();
	});

	it("renders start year input with empty value by default", () => {
		render(<Wrapper />);
		const startYearInput = screen.getByPlaceholderText(
			"2015",
		) as HTMLInputElement;
		expect(startYearInput.value).toBe("");
	});

	it("renders end year input with empty value by default", () => {
		render(<Wrapper />);
		const endYearInput = screen.getByPlaceholderText(
			"2020",
		) as HTMLInputElement;
		expect(endYearInput.value).toBe("");
	});

	it("renders both inputs in a container", () => {
		const { container } = render(<Wrapper />);
		const inputs = container.querySelectorAll('input[type="number"]');
		expect(inputs.length).toBe(2);
	});

	it("renders form with both fields visible", () => {
		const { container } = render(<Wrapper />);
		const inputs = container.querySelectorAll('input[type="number"]');
		expect(inputs.length).toBe(2);
	});

	it("renders start and end year inputs", () => {
		render(<Wrapper />);
		expect(screen.getByPlaceholderText("2015")).toBeInTheDocument();
		expect(screen.getByPlaceholderText("2020")).toBeInTheDocument();
	});

	it("renders form control wrapper for each field", () => {
		const { container } = render(<Wrapper />);
		const inputs = container.querySelectorAll('input[type="number"]');
		expect(inputs.length).toBe(2);
		inputs.forEach((input) => {
			expect(input.parentElement).toBeInTheDocument();
		});
	});

	it("form initializes with empty values", () => {
		render(<Wrapper />);
		const startYearInput = screen.getByPlaceholderText(
			"2015",
		) as HTMLInputElement;
		const endYearInput = screen.getByPlaceholderText(
			"2020",
		) as HTMLInputElement;
		expect(startYearInput.value).toBe("");
		expect(endYearInput.value).toBe("");
	});

	it("renders both inputs with proper structure", () => {
		const { container } = render(<Wrapper />);
		const inputs = container.querySelectorAll('input[type="number"]');
		expect(inputs.length).toBe(2);
		expect(inputs[0]).toHaveAttribute("placeholder", "2015");
		expect(inputs[1]).toHaveAttribute("placeholder", "2020");
	});
});
