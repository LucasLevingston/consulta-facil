import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./use-billing-settings", () => ({
	useBillingSettings: vi.fn(),
}));
vi.mock("./use-update-billing-settings", () => ({
	useUpdateBillingSettings: vi.fn(),
}));
vi.mock("./billing-settings-form-fields", () => ({
	BillingSettingsFormFields: () => (
		<div>
			<input type="hidden" value="form-fields" />
			Form Fields
		</div>
	),
}));
vi.mock("@/components/custom/page-header", () => ({
	default: ({ title, description, icon }: unknown) => (
		<div>
			{icon}
			<h1>{title}</h1>
			<p>{description}</p>
		</div>
	),
}));
vi.mock("@/components/custom/suspense-boundary/suspense-boundary", () => ({
	SuspenseBoundary: ({ children }: { children: unknown }) => <>{children}</>,
}));
vi.mock("@/components/ui/button", () => ({
	Button: ({
		children,
		disabled,
		type,
	}: {
		children: unknown;
		disabled: boolean;
		type: string;
	}) => (
		<button type={type} disabled={disabled}>
			{children}
		</button>
	),
}));
vi.mock("@/components/ui/form", () => ({
	Form: ({ children }: { children: unknown }) => <div>{children}</div>,
}));
vi.mock("sonner", () => ({
	toast: {
		success: vi.fn(),
		error: vi.fn(),
	},
}));
vi.mock("lucide-react", () => ({
	Settings: () => <div>Settings Icon</div>,
}));

import { AdminBillingSettingsView } from "./billing-settings-view";
import { useBillingSettings } from "./use-billing-settings";
import { useUpdateBillingSettings } from "./use-update-billing-settings";

const mockUseBillingSettings = vi.mocked(useBillingSettings);
const mockUseUpdateBillingSettings = vi.mocked(useUpdateBillingSettings);

describe("AdminBillingSettingsView", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockUseBillingSettings.mockReturnValue({
			data: {
				defaultCurrency: "BRL",
				defaultGateway: "MOCK",
				pixExpirationMinutes: 30,
				invoiceExpirationDays: 7,
				defaultTrialDays: 14,
			},
		} as never);
		mockUseUpdateBillingSettings.mockReturnValue({
			mutate: vi.fn(),
			isPending: false,
		} as never);
	});

	it("renders the settings header", () => {
		render(<AdminBillingSettingsView />);

		expect(screen.getByText("Configurações de Cobrança")).toBeInTheDocument();
		expect(
			screen.getByText("Parâmetros globais do módulo financeiro."),
		).toBeInTheDocument();
	});

	it("renders the form fields", () => {
		render(<AdminBillingSettingsView />);

		expect(screen.getByText("Form Fields")).toBeInTheDocument();
	});

	it("renders the save button", () => {
		render(<AdminBillingSettingsView />);

		expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument();
	});

	it("displays loading state on submit", async () => {
		mockUseUpdateBillingSettings.mockReturnValue({
			mutate: vi.fn((_data, options) => options.onSuccess?.()),
			isPending: true,
		} as never);

		render(<AdminBillingSettingsView />);

		expect(
			screen.getByRole("button", { name: "Salvando..." }),
		).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Salvando..." })).toBeDisabled();
	});

	it("disables the button when updating is pending", () => {
		mockUseUpdateBillingSettings.mockReturnValue({
			mutate: vi.fn(),
			isPending: true,
		} as never);

		render(<AdminBillingSettingsView />);

		expect(screen.getByRole("button", { name: "Salvando..." })).toBeDisabled();
	});

	it("enables the button when not updating", () => {
		render(<AdminBillingSettingsView />);

		expect(screen.getByRole("button", { name: "Salvar" })).not.toBeDisabled();
	});

	it("renders form in a space-y-6 container", () => {
		const { container } = render(<AdminBillingSettingsView />);

		const viewContainer = container.querySelector(".space-y-6");
		expect(viewContainer).toBeInTheDocument();
	});
});
