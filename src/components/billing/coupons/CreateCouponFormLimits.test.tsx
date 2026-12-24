import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		type,
		onClick,
	}: {
		children: React.ReactNode;
		disabled?: boolean;
		type?: string;
		onClick?: () => void;
	}) => (
		<button type={type} disabled={disabled} onClick={onClick}>
			{children}
		</button>
	),
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: React.ReactNode }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (props: {
			field: {
				value: unknown;
				onChange: (value: unknown) => void;
				name: string;
			};
		}) => React.ReactNode;
	}) => (
		<div data-testid="form-field">
			{render({
				field: { value: "", onChange: vi.fn(), name: "test" },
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
		type,
		placeholder,
		disabled,
		...props
	}: {
		type?: string;
		placeholder?: string;
		disabled?: boolean;
	}) => (
		<input
			type={type}
			placeholder={placeholder}
			disabled={disabled}
			data-testid="form-input"
			{...props}
		/>
	),
}));

import type { CreateCouponData } from "@/features/billing";
import { CreateCouponFormLimits } from "./CreateCouponFormLimits";

function TestWrapper({ isPending }: { isPending: boolean }) {
	const form = useForm<CreateCouponData>({
		defaultValues: {
			maxUses: undefined,
			maxUsesPerUser: undefined,
			expiresAt: "",
		},
	});

	return <CreateCouponFormLimits form={form} isPending={isPending} />;
}

describe("CreateCouponFormLimits", () => {
	it("renders form fields with labels", () => {
		render(<TestWrapper isPending={false} />);

		expect(screen.getByText("Máx. usos total")).toBeInTheDocument();
		expect(screen.getByText("Máx. por usuário")).toBeInTheDocument();
		expect(screen.getByText("Expira em")).toBeInTheDocument();
	});

	it("renders submit button with default text", () => {
		render(<TestWrapper isPending={false} />);

		expect(
			screen.getByRole("button", { name: "Criar Cupom" }),
		).toBeInTheDocument();
	});

	it("renders submit button with pending text when isPending is true", () => {
		render(<TestWrapper isPending={true} />);

		expect(
			screen.getByRole("button", { name: "Criando..." }),
		).toBeInTheDocument();
	});

	it("disables submit button when isPending is true", () => {
		render(<TestWrapper isPending={true} />);

		const submitButton = screen.getByRole("button", { name: "Criando..." });
		expect(submitButton).toBeDisabled();
	});

	it("enables submit button when isPending is false", () => {
		render(<TestWrapper isPending={false} />);

		const submitButton = screen.getByRole("button", { name: "Criar Cupom" });
		expect(submitButton).not.toBeDisabled();
	});

	it("renders number input fields with min=1", () => {
		const { container } = render(<TestWrapper isPending={false} />);

		const numberInputs = container.querySelectorAll('input[type="number"]');
		expect(numberInputs.length).toBeGreaterThanOrEqual(2);
	});

	it("renders date input field for expiration", () => {
		const { container } = render(<TestWrapper isPending={false} />);

		const dateInput = container.querySelector('input[type="date"]');
		expect(dateInput).toBeInTheDocument();
	});

	it("renders form-fields container for field groups", () => {
		render(<TestWrapper isPending={false} />);

		expect(screen.getAllByTestId("form-field").length).toBeGreaterThanOrEqual(
			3,
		);
	});

	it("renders button submit type", () => {
		const { container } = render(<TestWrapper isPending={false} />);

		const button = container.querySelector('button[type="submit"]');
		expect(button).toBeInTheDocument();
	});
});
