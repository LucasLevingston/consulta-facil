import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: vi.fn(() => vi.fn()),
}));

vi.mock("@/features/auth", () => ({
	emailSchema: { parse: vi.fn() },
	type: {},
}));

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: vi.fn(({ name }: { name: string }) => (
		<input data-testid={`field-${name}`} type="email" />
	)),
	FormFieldType: {
		EMAIL: "EMAIL",
		INPUT: "INPUT",
	},
}));

vi.mock("@/components/custom/forms-components/custom-submit-button", () => ({
	CustomSubmitButton: vi.fn(
		({
			children,
			disabled,
		}: {
			children: React.ReactNode;
			disabled?: boolean;
		}) => (
			<button type="submit" disabled={disabled}>
				{children}
			</button>
		),
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import MagicLinkRequestForm from "./MagicLinkRequestForm";

describe("MagicLinkRequestForm", () => {
	it("renderiza o campo de email", () => {
		render(<MagicLinkRequestForm onSubmit={vi.fn()} isPending={false} />);
		expect(screen.getByTestId("field-email")).toBeInTheDocument();
	});

	it("renderiza o botão com texto 'Enviar link de acesso'", () => {
		render(<MagicLinkRequestForm onSubmit={vi.fn()} isPending={false} />);
		expect(screen.getByText("Enviar link de acesso")).toBeInTheDocument();
	});

	it("desabilita o botão quando isPending=true", () => {
		render(<MagicLinkRequestForm onSubmit={vi.fn()} isPending={true} />);
		const button = screen.getByRole("button");
		expect(button).toBeDisabled();
	});

	it("renderiza o botão habilitado quando isPending=false", () => {
		render(<MagicLinkRequestForm onSubmit={vi.fn()} isPending={false} />);
		const button = screen.getByRole("button");
		expect(button).not.toBeDisabled();
	});
});
