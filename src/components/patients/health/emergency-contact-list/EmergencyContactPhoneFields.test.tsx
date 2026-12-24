import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: Record<string, unknown>) => <div>{children}</div>,
	FormField: ({ render: renderFn, name }: Record<string, unknown>) =>
		renderFn({
			field: {
				value: undefined,
				onChange: vi.fn(),
				onBlur: vi.fn(),
				ref: vi.fn(),
				name: String(name),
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

vi.mock("@/components/ui/select", () => ({
	Select: ({ children, _onValueChange }: Record<string, unknown>) => (
		<div data-testid="select">{children}</div>
	),
	SelectContent: ({ children }: Record<string, unknown>) => (
		<div data-testid="select-content">{children}</div>
	),
	SelectItem: ({ children, value }: Record<string, unknown>) => (
		<option value={String(value)} data-testid={`select-item-${value}`}>
			{children}
		</option>
	),
	SelectTrigger: ({ children }: Record<string, unknown>) => (
		<div data-testid="select-trigger">{children}</div>
	),
	SelectValue: ({ placeholder }: Record<string, unknown>) => (
		<div data-testid="select-value">{String(placeholder)}</div>
	),
}));

vi.mock("@/features/patients", () => ({
	RELATIONSHIP_LABELS: {
		PARENT: "Pai/Mãe",
		SPOUSE: "Cônjuge",
		CHILD: "Filho/a",
		SIBLING: "Irmão/ã",
		OTHER: "Outro",
	},
}));

import { EmergencyContactPhoneFields } from "./EmergencyContactPhoneFields";

// Wrapper component to provide form context
function Wrapper() {
	const { control } = useForm();
	return <EmergencyContactPhoneFields control={control} />;
}

describe("EmergencyContactPhoneFields", () => {
	it("renders relationship select field", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select")).toBeInTheDocument();
	});

	it("renders phone input field", () => {
		render(<Wrapper />);
		expect(screen.getByPlaceholderText("(11) 99999-0000")).toBeInTheDocument();
	});

	it("renders relationship label", () => {
		render(<Wrapper />);
		expect(screen.getByText("Parentesco")).toBeInTheDocument();
	});

	it("renders phone label", () => {
		render(<Wrapper />);
		expect(screen.getByText("Telefone")).toBeInTheDocument();
	});

	it("renders flex container with gap-4", () => {
		const { container } = render(<Wrapper />);
		const wrapper = container.querySelector(".flex.gap-4");
		expect(wrapper).toBeInTheDocument();
	});

	it("renders both fields as flex-1", () => {
		const { container } = render(<Wrapper />);
		const formItems = container.querySelectorAll(".flex-1");
		expect(formItems.length).toBe(2);
	});

	it("select trigger has correct placeholder", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select-value")).toHaveTextContent("Selecione");
	});

	it("phone input field is present in the form", () => {
		render(<Wrapper />);
		const phoneInput = screen.getByPlaceholderText("(11) 99999-0000");
		expect(phoneInput).toBeInTheDocument();
	});

	it("renders phone input with correct placeholder", () => {
		render(<Wrapper />);
		expect(screen.getByPlaceholderText("(11) 99999-0000")).toBeInTheDocument();
	});

	it("renders select content with relationship options", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select-content")).toBeInTheDocument();
	});

	it("displays all relationship options", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select-item-PARENT")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-SPOUSE")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-CHILD")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-SIBLING")).toBeInTheDocument();
		expect(screen.getByTestId("select-item-OTHER")).toBeInTheDocument();
	});

	it("renders parent label text", () => {
		render(<Wrapper />);
		expect(screen.getByText("Pai/Mãe")).toBeInTheDocument();
	});

	it("renders spouse label text", () => {
		render(<Wrapper />);
		expect(screen.getByText("Cônjuge")).toBeInTheDocument();
	});

	it("renders child label text", () => {
		render(<Wrapper />);
		expect(screen.getByText("Filho/a")).toBeInTheDocument();
	});

	it("phone input renders with correct placeholder text", () => {
		render(<Wrapper />);
		const phoneInput = screen.getByPlaceholderText("(11) 99999-0000");
		expect(phoneInput.placeholder).toBe("(11) 99999-0000");
	});

	it("renders form control inside select trigger", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
	});

	it("renders both fields with form item wrapper", () => {
		const { container } = render(<Wrapper />);
		const formItems = container.querySelectorAll("[class*='flex-1']");
		expect(formItems.length).toBeGreaterThanOrEqual(2);
	});

	it("phone and relationship fields render together", () => {
		render(<Wrapper />);
		const phoneInput = screen.getByPlaceholderText("(11) 99999-0000");
		const selectElement = screen.getByTestId("select");
		expect(phoneInput).toBeInTheDocument();
		expect(selectElement).toBeInTheDocument();
	});

	it("renders select trigger with form control", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("select-trigger")).toBeInTheDocument();
	});
});
