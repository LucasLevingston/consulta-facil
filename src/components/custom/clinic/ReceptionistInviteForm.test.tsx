import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => (
		<form>{children}</form>
	),
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, ...props }: unknown) => (
		<button type="button" {...props}>
			{children}
		</button>
	),
}));

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	__esModule: true,
	default: ({ label, placeholder }: unknown) => (
		<input
			type="email"
			placeholder={placeholder as string}
			aria-label={label as string}
		/>
	),
	FormFieldType: { EMAIL: "email" },
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: ({ children }: { children: React.ReactNode }) => (
		<button type="submit">{children}</button>
	),
}));

import type { InviteReceptionistInput } from "@/features/clinics";
import { ReceptionistInviteForm } from "./ReceptionistInviteForm";

function TestWrapper({
	onSubmit,
	onCancel,
}: {
	onSubmit: (e: unknown) => void;
	onCancel: () => void;
}) {
	const form = useForm<InviteReceptionistInput>({
		defaultValues: { email: "" },
	});
	return (
		<FormProvider {...form}>
			<ReceptionistInviteForm
				form={form}
				onSubmit={onSubmit}
				onCancel={onCancel}
			/>
		</FormProvider>
	);
}

describe("ReceptionistInviteForm", () => {
	it("renderiza o formulário com todos os campos", () => {
		const mockOnSubmit = vi.fn();
		const mockOnCancel = vi.fn();

		render(<TestWrapper onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

		expect(
			screen.getByPlaceholderText("usuario@email.com"),
		).toBeInTheDocument();
	});

	it("renderiza o botão Adicionar com texto correto", () => {
		const mockOnSubmit = vi.fn();
		const mockOnCancel = vi.fn();

		render(<TestWrapper onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

		expect(
			screen.getByRole("button", { name: /Adicionar/i }),
		).toBeInTheDocument();
	});

	it("renderiza o botão Cancelar", () => {
		const mockOnSubmit = vi.fn();
		const mockOnCancel = vi.fn();

		render(<TestWrapper onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

		expect(
			screen.getByRole("button", { name: /Cancelar/i }),
		).toBeInTheDocument();
	});

	it("chama onCancel quando botão Cancelar é clicado", async () => {
		const mockOnSubmit = vi.fn();
		const mockOnCancel = vi.fn();

		render(<TestWrapper onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);

		const cancelButton = screen.getByRole("button", { name: /Cancelar/i });
		await userEvent.click(cancelButton);

		expect(mockOnCancel).toHaveBeenCalled();
	});

	it("renderiza os botões na ordem correta: campo, adicionar, cancelar", () => {
		const mockOnSubmit = vi.fn();
		const mockOnCancel = vi.fn();

		const { container } = render(
			<TestWrapper onSubmit={mockOnSubmit} onCancel={mockOnCancel} />,
		);

		const buttons = container.querySelectorAll("button");
		expect(buttons.length).toBe(2);
		expect(buttons[0]).toHaveTextContent("Adicionar");
		expect(buttons[1]).toHaveTextContent("Cancelar");
	});
});
