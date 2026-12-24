import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormField: ({
		render,
	}: {
		render: (props: {
			field: {
				value: string;
				onChange: (val: string) => void;
			};
		}) => React.ReactNode;
	}) => render({ field: { value: "AT_CONSULTATION", onChange: vi.fn() } }),
	FormItem: ({ children, className: _className }: Record<string, unknown>) => (
		<div data-testid="form-item">{children}</div>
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

import type { UpdatePaymentSettingsInput } from "@/features/professionals";
import { PaymentTimingField } from "./PaymentTimingField";

function Wrapper() {
	const form = useForm<UpdatePaymentSettingsInput>({
		defaultValues: {
			paymentTiming: "AT_CONSULTATION",
			acceptedPaymentMethods: [],
		},
	});
	return <PaymentTimingField control={form.control} />;
}

describe("PaymentTimingField", () => {
	it("renders form label", () => {
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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
		expect(screen.getByText("Momento do pagamento")).toBeInTheDocument();
	});

	it("renders form item", () => {
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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
		expect(screen.getByTestId("form-item")).toBeInTheDocument();
	});

	it("renders form message", () => {
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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

	it("renders without throwing error", () => {
		const consoleError = vi
			.spyOn(console, "error")
			.mockImplementation(() => {});
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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

	it("accepts control prop without errors", () => {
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
				<PaymentTimingField control={controlMock} />
			</form>,
		);
		expect(screen.getByText("Momento do pagamento")).toBeInTheDocument();
	});

	it("renders two timing option buttons", () => {
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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
		expect(screen.getByText("No agendamento")).toBeInTheDocument();
		expect(screen.getByText("Na consulta")).toBeInTheDocument();
	});

	it("renders timing option descriptions", () => {
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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
		expect(
			screen.getByText("Paciente paga ao marcar a consulta"),
		).toBeInTheDocument();
		expect(
			screen.getByText("Paciente paga presencialmente no dia"),
		).toBeInTheDocument();
	});

	it("renders timing options as buttons", () => {
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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
		const buttons = screen.getAllByRole("button");
		expect(buttons.length).toBeGreaterThanOrEqual(2);
	});

	it("buttons have type button", () => {
		render(
			<form>
				<Wrapper>
					<PaymentTimingField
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
		const buttons = screen.getAllByRole("button");
		buttons.forEach((button) => {
			expect(button).toHaveAttribute("type", "button");
		});
	});
});
