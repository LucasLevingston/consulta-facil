import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render: renderField,
	}: {
		render: (params: {
			field: {
				name: string;
				value: string;
				onChange: (e: { target: { value: string } }) => void;
			};
		}) => React.ReactNode;
	}) => (
		<div data-testid="form-field">
			{renderField({
				field: {
					name: "test",
					value: "",
					onChange: vi.fn(),
				},
			})}
		</div>
	),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => <div data-testid="form-message" />,
}));

vi.mock("@/components/ui/input", () => ({
	Input: ({
		placeholder,
		value,
		onChange,
		maxLength,
		..._props
	}: {
		placeholder?: string;
		value?: string;
		onChange?: (e: { target: { value: string } }) => void;
		maxLength?: number;
		[key: string]: unknown;
	}) => (
		<input
			type="text"
			placeholder={placeholder}
			value={value}
			onChange={onChange}
			maxLength={maxLength}
		/>
	),
}));

import { AddressCityFields } from "./AddressCityFields";

function TestWrapper() {
	const { control } = useForm({
		defaultValues: {
			neighborhood: "",
			complement: "",
			city: "",
			state: "",
		},
	});

	return <AddressCityFields control={control} />;
}

describe("AddressCityFields", () => {
	it("renders neighborhood field", () => {
		render(<TestWrapper />);
		expect(screen.getByPlaceholderText("Bairro")).toBeInTheDocument();
	});

	it("renders neighborhood label", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Bairro")).toBeInTheDocument();
	});

	it("renders complement field", () => {
		render(<TestWrapper />);
		expect(
			screen.getByPlaceholderText("Sala 1, Andar 2..."),
		).toBeInTheDocument();
	});

	it("renders complement label", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Complemento")).toBeInTheDocument();
	});

	it("renders city field", () => {
		render(<TestWrapper />);
		expect(screen.getByPlaceholderText("São Paulo")).toBeInTheDocument();
	});

	it("renders city label", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Cidade")).toBeInTheDocument();
	});

	it("renders state field", () => {
		render(<TestWrapper />);
		expect(screen.getByPlaceholderText("SP")).toBeInTheDocument();
	});

	it("renders state label", () => {
		render(<TestWrapper />);
		expect(screen.getByText("Estado")).toBeInTheDocument();
	});

	it("state field has max length of 2", () => {
		render(<TestWrapper />);
		const stateInput = screen.getByPlaceholderText("SP");
		expect(stateInput).toHaveAttribute("maxlength", "2");
	});

	it("renders form items for all fields", () => {
		render(<TestWrapper />);
		const formItems = screen.getAllByTestId("form-item");
		expect(formItems.length).toBeGreaterThanOrEqual(4);
	});

	it("renders form controls for input fields", () => {
		render(<TestWrapper />);
		const formControls = screen.getAllByTestId("form-control");
		expect(formControls.length).toBeGreaterThanOrEqual(4);
	});

	it("renders form messages", () => {
		render(<TestWrapper />);
		const formMessages = screen.getAllByTestId("form-message");
		expect(formMessages.length).toBeGreaterThanOrEqual(2);
	});

	it("neighborhood and complement are in same row", () => {
		const { container } = render(<TestWrapper />);
		const gaps = container.querySelectorAll(".flex.gap-4");
		expect(gaps.length).toBeGreaterThanOrEqual(1);
	});

	it("city and state are in same row", () => {
		const { container } = render(<TestWrapper />);
		const gaps = container.querySelectorAll(".flex.gap-4");
		expect(gaps.length).toBeGreaterThanOrEqual(2);
	});
});
