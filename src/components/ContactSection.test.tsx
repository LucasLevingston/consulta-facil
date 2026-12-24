import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@hookform/resolvers/zod", () => ({
	zodResolver: (_schema: unknown) => {
		return () => Promise.resolve({});
	},
}));

vi.mock("react-hook-form", () => ({
	useForm: () => ({
		register: (name: string) => ({ name }),
		handleSubmit:
			(_callback: (data: unknown) => Promise<void>) =>
			async (e: { preventDefault?: () => void }) => {
				e?.preventDefault?.();
				await _callback({});
			},
		formState: { isSubmitting: false },
		reset: vi.fn(),
		getValues: (name?: string) => {
			if (name === "name") return "";
			if (name === "email") return "";
			if (name === "message") return "";
			return {};
		},
	}),
}));

vi.mock("@/components/custom/forms-components/custom-form-field", () => ({
	default: ({
		name,
		fieldType,
		form: _form,
	}: {
		name: string;
		fieldType: string;
		form: { register?: (n: string) => unknown };
	}) => (
		<div data-testid={`field-${name}`}>
			{fieldType === "TEXTAREA" ? (
				<textarea data-testid={`textarea-${name}`} />
			) : (
				<input data-testid={`input-${name}`} />
			)}
		</div>
	),
	FormFieldType: {
		INPUT: "INPUT",
		TEXTAREA: "TEXTAREA",
	},
}));

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		onClick,
		type,
		disabled,
		className,
	}: {
		children: React.ReactNode;
		onClick?: () => void;
		type?: string;
		disabled?: boolean;
		className?: string;
	}) => (
		<button
			type={type as "button" | "submit" | undefined}
			onClick={onClick}
			disabled={disabled}
			className={className}
		>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { ContactSection } from "./ContactSection/ContactSection";

describe("ContactSection", () => {
	it("renders the section heading", () => {
		render(<ContactSection />);
		expect(screen.getByText("Entre em Contato")).toBeInTheDocument();
	});

	it("renders form fields for name, email, and message", () => {
		render(<ContactSection />);
		expect(screen.getByTestId("field-name")).toBeInTheDocument();
		expect(screen.getByTestId("field-email")).toBeInTheDocument();
		expect(screen.getByTestId("field-message")).toBeInTheDocument();
	});

	it("renders submit button with correct text and attributes", () => {
		render(<ContactSection />);
		const submitButton = screen.getByText("Enviar Mensagem");
		expect(submitButton).toBeInTheDocument();
		expect(submitButton).toHaveAttribute("type", "submit");
	});

	it("renders section with correct styling classes", () => {
		const { container } = render(<ContactSection />);
		const section = container.querySelector("section");
		expect(section).toHaveClass("w-full");
		expect(section).toHaveClass("bg-gray-100");
	});

	it("renders form element in the DOM", () => {
		const { container } = render(<ContactSection />);
		const form = container.querySelector("form");
		expect(form).toBeInTheDocument();
	});
});
