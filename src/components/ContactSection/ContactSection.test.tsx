import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({ name }: { name: string }) => (
		<input data-testid={`field-${name}`} name={name} />
	),
	FormFieldType: { INPUT: "input", TEXTAREA: "textarea" },
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
	FormField: () => null,
	FormItem: () => null,
	FormLabel: () => null,
	FormControl: () => null,
	FormMessage: () => null,
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({ children, onClick, disabled, ...props }: any) => (
		<button onClick={onClick} disabled={disabled} {...props}>
			{children}
		</button>
	),
}));

import { ContactSection } from "./ContactSection";

describe("ContactSection", () => {
	it("renders 'Entre em Contato' heading", () => {
		render(<ContactSection />);
		expect(screen.getByText("Entre em Contato")).toBeInTheDocument();
	});

	it("renders 'Enviar Mensagem' button", () => {
		render(<ContactSection />);
		expect(
			screen.getByRole("button", { name: /Enviar Mensagem/i }),
		).toBeInTheDocument();
	});

	it("submit button is not disabled initially", () => {
		render(<ContactSection />);
		const submitBtn = screen.getByRole("button", { name: /Enviar Mensagem/i });
		expect(submitBtn).not.toBeDisabled();
	});

	it("renders form fields that accept input", () => {
		render(<ContactSection />);

		const nameField = screen.getByTestId("field-name");
		const emailField = screen.getByTestId("field-email");
		const messageField = screen.getByTestId("field-message");

		expect(nameField).toBeInTheDocument();
		expect(emailField).toBeInTheDocument();
		expect(messageField).toBeInTheDocument();

		// Test that fields are interactive
		fireEvent.change(nameField, { target: { value: "João" } });
		expect(nameField).toHaveValue("João");
	});
});
