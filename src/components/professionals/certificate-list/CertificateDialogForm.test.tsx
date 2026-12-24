import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<form>{children}</form>
	),
	FormField: ({
		render,
	}: {
		render: (arg: {
			field: { value: string; onChange: () => void };
		}) => React.ReactNode;
	}) =>
		render({
			field: { value: "", onChange: vi.fn() },
		}),
	FormItem: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormLabel: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div>{children}</div>
	),
	FormMessage: () => null,
}));
vi.mock("@/components/ui/input", () => ({
	Input: vi.fn((props: React.InputHTMLAttributes<HTMLInputElement>) => (
		<input {...props} />
	)),
}));
vi.mock("@/components/ui/button", () => ({
	Button: vi.fn(
		({
			children,
			onClick,
			disabled,
			type,
		}: {
			children: React.ReactNode;
			onClick?: () => void;
			disabled?: boolean;
			type?: "button" | "submit";
		}) => (
			<button type={type} onClick={onClick} disabled={disabled}>
				{children}
			</button>
		),
	),
}));
vi.mock("./CertificateOptionalFields", () => ({
	CertificateOptionalFields: vi.fn(() => <div data-testid="optional-fields" />),
}));

import type { ProfessionalCertificateInput } from "@/features/professionals";
import { CertificateDialogForm } from "./CertificateDialogForm";

function FormWrapper({
	onSubmit,
	isPending,
	onClose,
}: {
	onSubmit: (data: ProfessionalCertificateInput) => void;
	isPending: boolean;
	onClose: () => void;
}) {
	const form = useForm<ProfessionalCertificateInput>();
	return (
		<CertificateDialogForm
			form={form}
			onSubmit={onSubmit}
			isPending={isPending}
			onClose={onClose}
		/>
	);
}

describe("CertificateDialogForm", () => {
	const mockOnSubmit = vi.fn();
	const mockOnClose = vi.fn();

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it("renders 'Título' label", () => {
		render(
			<FormWrapper
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByText("Título")).toBeInTheDocument();
	});

	it("renders input with placeholder 'ACLS, BLS, MBA...'", () => {
		render(
			<FormWrapper
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(
			screen.getByPlaceholderText("ACLS, BLS, MBA..."),
		).toBeInTheDocument();
	});

	it("renders CertificateOptionalFields", () => {
		render(
			<FormWrapper
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByTestId("optional-fields")).toBeInTheDocument();
	});

	it("renders 'Salvar' submit button", () => {
		render(
			<FormWrapper
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);
		expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument();
	});

	it("renders 'Cancelar' button and calls onClose when clicked", async () => {
		const user = userEvent.setup();
		render(
			<FormWrapper
				onSubmit={mockOnSubmit}
				isPending={false}
				onClose={mockOnClose}
			/>,
		);

		const cancelButton = screen.getByRole("button", { name: "Cancelar" });
		expect(cancelButton).toBeInTheDocument();

		await user.click(cancelButton);
		expect(mockOnClose).toHaveBeenCalledTimes(1);
	});
});
