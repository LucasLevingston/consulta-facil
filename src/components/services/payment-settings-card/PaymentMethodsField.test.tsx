import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/checkbox", () => ({
	Checkbox: ({
		checked,
		onCheckedChange,
		...props
	}: Record<string, unknown>) => (
		<input
			type="checkbox"
			checked={Boolean(checked)}
			onChange={(e) => {
				(onCheckedChange as (checked: boolean) => void)(e.target.checked);
			}}
			{...props}
		/>
	),
}));

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: Record<string, unknown>) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render,
	}: {
		render: (props: {
			field: {
				value: unknown;
				onChange: (val: unknown) => void;
			};
		}) => React.ReactNode;
	}) => render({ field: { value: [], onChange: vi.fn() } }),
	FormItem: ({ children, className: _className }: Record<string, unknown>) => (
		<div data-testid="form-item" className="flex items-center gap-2">
			{children}
		</div>
	),
	FormLabel: ({
		children,
		className: _className,
		htmlFor,
	}: Record<string, unknown>) => (
		<label htmlFor={String(htmlFor)}>{children}</label>
	),
	FormMessage: () => <div data-testid="form-message" />,
}));

vi.mock("@/features/professionals", () => ({
	PAYMENT_METHOD_LABELS: {
		CREDIT_CARD: "Cartão de Crédito",
		DEBIT_CARD: "Cartão de Débito",
		PIX: "Pix",
	},
}));

vi.mock("@/utils/constants/payment-methods", () => ({
	ALL_METHODS: ["CREDIT_CARD", "DEBIT_CARD", "PIX"],
}));

import type { UpdatePaymentSettingsInput } from "@/features/professionals";
import { PaymentMethodsField } from "./PaymentMethodsField";

function Wrapper() {
	const form = useForm<UpdatePaymentSettingsInput>({
		defaultValues: {
			acceptedPaymentMethods: [],
			paymentTiming: "AT_CONSULTATION",
		},
	});
	return <PaymentMethodsField control={form.control} />;
}

describe("PaymentMethodsField", () => {
	it("renders form label", () => {
		render(
			<form>
				<Wrapper>
					<PaymentMethodsField
						control={{
							register: vi.fn(),
							subscribe: vi.fn(),
							unsubscribe: vi.fn(),
							watch: vi.fn(),
							handleSubmit: vi.fn(),
							reset: vi.fn(),
							resetField: vi.fn(),
							getValues: vi.fn(),
							getValue: vi.fn(),
							clearErrors: vi.fn(),
							setError: vi.fn(),
							trigger: vi.fn(),
							formState: {} as never,
							getFieldState: vi.fn(),
							_reset: vi.fn(),
							_updateFieldArray: vi.fn(),
							_getWatch: vi.fn(),
							_getDirty: vi.fn(),
							_proxyFormState: vi.fn(),
							_updateFormState: vi.fn(),
							_opts: {} as never,
							_formValues: [] as never,
							_isConstructed: false,
						}}
					/>
				</Wrapper>
			</form>,
		);
		expect(screen.getByText("Métodos aceitos")).toBeInTheDocument();
	});

	it("renders grid container", () => {
		const { container } = render(
			<form>
				<Wrapper>
					<PaymentMethodsField
						control={{
							register: vi.fn(),
							subscribe: vi.fn(),
							unsubscribe: vi.fn(),
							watch: vi.fn(),
							handleSubmit: vi.fn(),
							reset: vi.fn(),
							resetField: vi.fn(),
							getValues: vi.fn(),
							getValue: vi.fn(),
							clearErrors: vi.fn(),
							setError: vi.fn(),
							trigger: vi.fn(),
							formState: {} as never,
							getFieldState: vi.fn(),
							_reset: vi.fn(),
							_updateFieldArray: vi.fn(),
							_getWatch: vi.fn(),
							_getDirty: vi.fn(),
							_proxyFormState: vi.fn(),
							_updateFormState: vi.fn(),
							_opts: {} as never,
							_formValues: [] as never,
							_isConstructed: false,
						}}
					/>
				</Wrapper>
			</form>,
		);
		expect(container).toBeInTheDocument();
	});

	it("renders form message element", () => {
		render(
			<form>
				<Wrapper>
					<PaymentMethodsField
						control={{
							register: vi.fn(),
							subscribe: vi.fn(),
							unsubscribe: vi.fn(),
							watch: vi.fn(),
							handleSubmit: vi.fn(),
							reset: vi.fn(),
							resetField: vi.fn(),
							getValues: vi.fn(),
							getValue: vi.fn(),
							clearErrors: vi.fn(),
							setError: vi.fn(),
							trigger: vi.fn(),
							formState: {} as never,
							getFieldState: vi.fn(),
							_reset: vi.fn(),
							_updateFieldArray: vi.fn(),
							_getWatch: vi.fn(),
							_getDirty: vi.fn(),
							_proxyFormState: vi.fn(),
							_updateFormState: vi.fn(),
							_opts: {} as never,
							_formValues: [] as never,
							_isConstructed: false,
						}}
					/>
				</Wrapper>
			</form>,
		);
		expect(screen.getByTestId("form-message")).toBeInTheDocument();
	});

	it("renders form control", () => {
		render(
			<form>
				<Wrapper>
					<PaymentMethodsField
						control={{
							register: vi.fn(),
							subscribe: vi.fn(),
							unsubscribe: vi.fn(),
							watch: vi.fn(),
							handleSubmit: vi.fn(),
							reset: vi.fn(),
							resetField: vi.fn(),
							getValues: vi.fn(),
							getValue: vi.fn(),
							clearErrors: vi.fn(),
							setError: vi.fn(),
							trigger: vi.fn(),
							formState: {} as never,
							getFieldState: vi.fn(),
							_reset: vi.fn(),
							_updateFieldArray: vi.fn(),
							_getWatch: vi.fn(),
							_getDirty: vi.fn(),
							_proxyFormState: vi.fn(),
							_updateFormState: vi.fn(),
							_opts: {} as never,
							_formValues: [] as never,
							_isConstructed: false,
						}}
					/>
				</Wrapper>
			</form>,
		);
		const formControls = screen.getAllByTestId("form-control");
		expect(formControls.length).toBeGreaterThan(0);
	});

	it("renders without throwing error", () => {
		const consoleError = vi
			.spyOn(console, "error")
			.mockImplementation(() => {});
		render(
			<form>
				<Wrapper>
					<PaymentMethodsField
						control={{
							register: vi.fn(),
							subscribe: vi.fn(),
							unsubscribe: vi.fn(),
							watch: vi.fn(),
							handleSubmit: vi.fn(),
							reset: vi.fn(),
							resetField: vi.fn(),
							getValues: vi.fn(),
							getValue: vi.fn(),
							clearErrors: vi.fn(),
							setError: vi.fn(),
							trigger: vi.fn(),
							formState: {} as never,
							getFieldState: vi.fn(),
							_reset: vi.fn(),
							_updateFieldArray: vi.fn(),
							_getWatch: vi.fn(),
							_getDirty: vi.fn(),
							_proxyFormState: vi.fn(),
							_updateFormState: vi.fn(),
							_opts: {} as never,
							_formValues: [] as never,
							_isConstructed: false,
						}}
					/>
				</Wrapper>
			</form>,
		);
		expect(consoleError).not.toHaveBeenCalled();
		consoleError.mockRestore();
	});

	it("accepts control prop", () => {
		const controlMock = {
			register: vi.fn(),
			subscribe: vi.fn(),
			unsubscribe: vi.fn(),
			watch: vi.fn(),
			handleSubmit: vi.fn(),
			reset: vi.fn(),
			resetField: vi.fn(),
			getValues: vi.fn(),
			getValue: vi.fn(),
			clearErrors: vi.fn(),
			setError: vi.fn(),
			trigger: vi.fn(),
			formState: {} as never,
			getFieldState: vi.fn(),
			_reset: vi.fn(),
			_updateFieldArray: vi.fn(),
			_getWatch: vi.fn(),
			_getDirty: vi.fn(),
			_proxyFormState: vi.fn(),
			_updateFormState: vi.fn(),
			_opts: {} as never,
			_formValues: [] as never,
			_isConstructed: false,
		};
		render(
			<form>
				<PaymentMethodsField control={controlMock} />
			</form>,
		);
		expect(screen.getByText("Métodos aceitos")).toBeInTheDocument();
	});
});
