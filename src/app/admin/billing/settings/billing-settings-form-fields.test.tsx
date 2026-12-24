import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/form", () => ({
	FormControl: ({ children }: { children: unknown }) => (
		<div data-testid="form-control">{children}</div>
	),
	FormField: ({
		render: renderFunc,
	}: {
		render: (props: {
			field: { value: unknown; onChange: unknown };
		}) => unknown;
	}) => renderFunc({ field: { value: "", onChange: vi.fn() } }),
	FormItem: ({ children }: { children: unknown }) => (
		<div data-testid="form-item">{children}</div>
	),
	FormLabel: ({ children }: { children: unknown }) => (
		// biome-ignore lint/a11y/noLabelWithoutControl: mock for testing
		<label data-testid="form-label">{children}</label>
	),
	FormMessage: () => <div data-testid="form-message" />,
}));
vi.mock("@/components/ui/input", () => ({
	Input: ({ type, value, ...props }: { type?: string; value?: unknown }) => (
		<input type={type || "text"} {...props} />
	),
}));

import type { UpdateBillingSettingsValues } from "@/features/billing";
import { BillingSettingsFormFields } from "./billing-settings-form-fields";

const FormWrapper = ({
	onRender,
}: {
	onRender?: (control: unknown) => void;
}) => {
	const form = useForm<UpdateBillingSettingsValues>({
		defaultValues: {
			defaultCurrency: "BRL",
			defaultGateway: "MERCADO_PAGO",
			pixExpirationMinutes: 15,
			invoiceExpirationDays: 30,
			defaultTrialDays: 7,
		},
	});

	onRender?.(form.control);

	return <BillingSettingsFormFields control={form.control} />;
};

describe("BillingSettingsFormFields", () => {
	it("renders currency field", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Moeda padrão")).toBeInTheDocument();
	});

	it("renders gateway field", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Gateway padrão")).toBeInTheDocument();
	});

	it("renders pix expiration field", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Expiração PIX (minutos)")).toBeInTheDocument();
	});

	it("renders invoice expiration field", () => {
		render(<FormWrapper />);

		expect(
			screen.getByText("Expiração de cobrança (dias)"),
		).toBeInTheDocument();
	});

	it("renders default trial days field", () => {
		render(<FormWrapper />);

		expect(screen.getByText("Dias de trial padrão")).toBeInTheDocument();
	});

	it("renders number fields with correct input type", () => {
		const { container } = render(<FormWrapper />);

		const numberInputs = container.querySelectorAll('input[type="number"]');
		expect(numberInputs.length).toBeGreaterThanOrEqual(3);
	});

	it("renders form controls for each field", () => {
		render(<FormWrapper />);

		const formControls = screen.getAllByTestId("form-control");
		expect(formControls.length).toBeGreaterThanOrEqual(5);
	});

	it("renders form items for each field", () => {
		render(<FormWrapper />);

		const formItems = screen.getAllByTestId("form-item");
		expect(formItems.length).toBeGreaterThanOrEqual(5);
	});

	it("renders form labels for each field", () => {
		render(<FormWrapper />);

		const formLabels = screen.getAllByTestId("form-label");
		expect(formLabels.length).toBeGreaterThanOrEqual(5);
	});

	it("renders form messages for validation errors", () => {
		render(<FormWrapper />);

		const formMessages = screen.getAllByTestId("form-message");
		expect(formMessages.length).toBeGreaterThanOrEqual(5);
	});

	it("renders text input for currency field", () => {
		const { container } = render(<FormWrapper />);

		const textInputs = container.querySelectorAll('input[type="text"]');
		expect(textInputs.length).toBeGreaterThanOrEqual(2);
	});
});
