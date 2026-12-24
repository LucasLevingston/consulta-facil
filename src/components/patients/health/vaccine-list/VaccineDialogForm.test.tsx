vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		onClick,
		type,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		onClick?: () => void;
		type?: "button" | "submit" | "reset";
	}) => (
		<button type={type} disabled={disabled} onClick={onClick}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (props: {
			field: { value: string; onChange: () => void };
		}) => React.ReactNode;
	}) => render({ field: { value: "", onChange: vi.fn() } }),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));

vi.mock("@/components/ui/input", () => ({
	Input: (props: React.InputHTMLAttributes<HTMLInputElement>) => (
		<input {...props} />
	),
}));

vi.mock("./VaccineOptionalFields", () => ({
	VaccineOptionalFields: vi.fn(() => (
		<div data-testid="optional-fields">Optional Fields</div>
	)),
}));

import { fireEvent, render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import type { PatientVaccineInput } from "@/features/patients";
import { VaccineDialogForm } from "./VaccineDialogForm";

const mockOnSubmit = vi.fn();
const mockOnClose = vi.fn();

function Wrapper({ isPending = false }: { isPending?: boolean }) {
	const form = useForm<PatientVaccineInput>({
		defaultValues: {
			vaccineName: "",
			doseNumber: "",
			administeredAt: "",
			notes: "",
		},
	});
	return (
		<VaccineDialogForm
			form={form}
			isPending={isPending}
			onSubmit={mockOnSubmit}
			onClose={mockOnClose}
		/>
	);
}

describe("VaccineDialogForm", () => {
	it("renders vaccine name input", () => {
		render(<Wrapper />);
		expect(
			screen.getByPlaceholderText("COVID-19, Influenza, Tétano..."),
		).toBeInTheDocument();
	});

	it("renders optional fields component", () => {
		render(<Wrapper />);
		expect(screen.getByTestId("optional-fields")).toBeInTheDocument();
	});

	it("renders Salvar and Cancelar buttons", () => {
		render(<Wrapper />);
		expect(screen.getByText("Salvar")).toBeInTheDocument();
		expect(screen.getByText("Cancelar")).toBeInTheDocument();
	});

	it("disables Salvar button when isPending is true", () => {
		render(<Wrapper isPending />);
		expect(screen.getByText("Salvando...")).toBeDisabled();
	});

	it("calls onClose when Cancelar is clicked", () => {
		render(<Wrapper />);
		fireEvent.click(screen.getByText("Cancelar"));
		expect(mockOnClose).toHaveBeenCalledOnce();
	});
});
